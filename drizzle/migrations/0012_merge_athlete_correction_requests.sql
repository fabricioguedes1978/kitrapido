ALTER TABLE public.athlete_correction_requests
  DROP CONSTRAINT athlete_correction_requests_observation_check;

ALTER TABLE public.athlete_correction_requests
  ADD CONSTRAINT athlete_correction_requests_observation_check
  CHECK (length(btrim(observation)) BETWEEN 3 AND 10000);

WITH duplicated AS (
  SELECT id, event_id, athlete_id, observation, requested_by_name, created_at
  FROM public.athlete_correction_requests
  WHERE status = 'pending'
), merged AS (
  SELECT
    event_id,
    athlete_id,
    (array_agg(id ORDER BY created_at, id))[1] AS keeper_id,
    string_agg(
      format(
        '[%s - %s]: %s',
        to_char(created_at AT TIME ZONE 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI'),
        regexp_replace(btrim(requested_by_name), '\s+', ' ', 'g'),
        btrim(observation)
      ),
      E'\n\n' ORDER BY created_at, id
    ) AS history
  FROM duplicated
  GROUP BY event_id, athlete_id
  HAVING count(*) > 1
)
UPDATE public.athlete_correction_requests AS target
SET observation = merged.history
FROM merged
WHERE target.id = merged.keeper_id;

WITH ranked AS (
  SELECT id, row_number() OVER (
    PARTITION BY event_id, athlete_id
    ORDER BY created_at, id
  ) AS position
  FROM public.athlete_correction_requests
  WHERE status = 'pending'
)
DELETE FROM public.athlete_correction_requests AS target
USING ranked
WHERE target.id = ranked.id AND ranked.position > 1;

CREATE UNIQUE INDEX correction_one_pending_per_athlete
  ON public.athlete_correction_requests(event_id, athlete_id)
  WHERE status = 'pending';

CREATE OR REPLACE FUNCTION public.get_open_athlete_correction(_event_id uuid, _athlete_id uuid)
RETURNS TABLE(request_id uuid, observation text, created_at timestamptz, requested_by_name text)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO public
AS $function$
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_event_access(_event_id) THEN
    RAISE EXCEPTION 'Sem permissão para consultar esta pendência';
  END IF;

  RETURN QUERY
    SELECT r.id, r.observation, r.created_at, r.requested_by_name
    FROM public.athlete_correction_requests r
    WHERE r.event_id = _event_id
      AND r.athlete_id = _athlete_id
      AND r.status = 'pending'
    ORDER BY r.created_at, r.id
    LIMIT 1;
END;
$function$;

CREATE OR REPLACE FUNCTION public.submit_athlete_correction(_event_id uuid, _athlete_id uuid, _observation text)
RETURNS TABLE(request_id uuid, observation text, appended boolean)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO public
AS $function$
DECLARE
  r public.athlete_correction_requests;
  actor text;
  entry text;
  previous text;
  new_history text;
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_event_access(_event_id) THEN
    RAISE EXCEPTION 'Sem permissão para registrar pendências neste evento';
  END IF;
  IF NOT (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.events e
      WHERE e.id = _event_id
        AND (e.athletes_lock_at IS NULL OR e.athletes_lock_at > now())
    )
  ) THEN
    RAISE EXCEPTION 'O prazo para registrar pendências neste evento encerrou';
  END IF;
  IF length(btrim(coalesce(_observation, ''))) < 3 OR length(btrim(coalesce(_observation, ''))) > 2000 THEN
    RAISE EXCEPTION 'A observação deve ter entre 3 e 2000 caracteres';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.athletes a
    WHERE a.id = _athlete_id AND a.event_id = _event_id
  ) THEN
    RAISE EXCEPTION 'Atleta não encontrado neste evento';
  END IF;

  SELECT regexp_replace(btrim(p.name), '\s+', ' ', 'g') INTO actor
  FROM public.profiles p
  WHERE p.id = auth.uid();
  IF coalesce(actor, '') = '' THEN
    RAISE EXCEPTION 'Nome do operador não encontrado';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtextextended(_athlete_id::text, 741852));

  entry := format(
    '[%s - %s]: %s',
    to_char(now() AT TIME ZONE 'America/Sao_Paulo', 'DD/MM/YYYY HH24:MI'),
    actor,
    btrim(_observation)
  );

  SELECT * INTO r
  FROM public.athlete_correction_requests existing
  WHERE existing.event_id = _event_id
    AND existing.athlete_id = _athlete_id
    AND existing.status = 'pending'
  ORDER BY existing.created_at, existing.id
  LIMIT 1
  FOR UPDATE;

  IF FOUND THEN
    previous := r.observation;
    new_history := rtrim(r.observation) || E'\n\n' || entry;
    IF length(new_history) > 10000 THEN
      RAISE EXCEPTION 'O histórico atingiu o limite; resolva esta pendência antes de abrir outra';
    END IF;

    UPDATE public.athlete_correction_requests
    SET observation = new_history
    WHERE id = r.id;

    INSERT INTO public.audit_logs(user_id, user_name, event_id, action, entity, entity_id, old_data, new_data)
    VALUES(
      auth.uid(), actor, _event_id, 'Pendência complementada', 'athletes', _athlete_id,
      jsonb_build_object('request_id', r.id, 'observation', previous),
      jsonb_build_object('request_id', r.id, 'observation', new_history)
    );

    RETURN QUERY SELECT r.id, new_history, true;
  ELSE
    INSERT INTO public.athlete_correction_requests AS inserted(
      event_id, athlete_id, observation, requested_by, requested_by_name
    ) VALUES(
      _event_id, _athlete_id, entry, auth.uid(), actor
    ) RETURNING inserted.id, inserted.observation INTO request_id, observation;

    INSERT INTO public.audit_logs(user_id, user_name, event_id, action, entity, entity_id, old_data, new_data)
    VALUES(
      auth.uid(), actor, _event_id, 'Pendência registrada', 'athletes', _athlete_id,
      NULL,
      jsonb_build_object('request_id', request_id, 'observation', observation)
    );

    RETURN QUERY SELECT request_id, observation, false;
  END IF;
END;
$function$;

REVOKE ALL ON FUNCTION public.get_open_athlete_correction(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_open_athlete_correction(uuid, uuid) TO authenticated;
REVOKE ALL ON FUNCTION public.submit_athlete_correction(uuid, uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.submit_athlete_correction(uuid, uuid, text) TO authenticated;