CREATE OR REPLACE FUNCTION public.resolve_athlete_correction(_request_id uuid, _changes jsonb, _note text DEFAULT '')
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO public AS $function$
DECLARE r public.athlete_correction_requests; a public.athletes; after_data public.athletes; actor text; k text; new_bib text; conflict_name text;
BEGIN
 SELECT * INTO r FROM public.athlete_correction_requests WHERE id=_request_id FOR UPDATE;
 IF NOT FOUND OR NOT public.can_manage_event(r.event_id) THEN RAISE EXCEPTION 'Sem permissão para resolver esta pendência'; END IF;
 IF r.status<>'pending' THEN RAISE EXCEPTION 'Esta pendência já foi resolvida'; END IF;
 IF jsonb_typeof(_changes) IS DISTINCT FROM 'object' OR length(coalesce(_note,''))>2000 THEN RAISE EXCEPTION 'Correção inválida'; END IF;
 FOR k IN SELECT jsonb_object_keys(_changes) LOOP
  IF k NOT IN ('name','birth_date','gender','equipe','city','modality','category','phone','email','bib_number','shirt_size','custom_1','custom_2','custom_3','custom_4','custom_5') THEN RAISE EXCEPTION 'Campo não permitido'; END IF;
  IF jsonb_typeof(_changes->k) NOT IN ('string','null') OR length(coalesce(_changes->>k,''))>500 THEN RAISE EXCEPTION 'Valor inválido'; END IF;
 END LOOP;
 SELECT * INTO a FROM public.athletes WHERE id=r.athlete_id AND event_id=r.event_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Atleta não encontrado'; END IF;
 IF _changes ? 'name' AND length(btrim(coalesce(_changes->>'name','')))=0 THEN RAISE EXCEPTION 'Informe o nome do atleta'; END IF;
 IF _changes ? 'bib_number' THEN
  new_bib := btrim(coalesce(_changes->>'bib_number',''));
  IF new_bib='' THEN RAISE EXCEPTION 'Informe o número de peito'; END IF;
  SELECT name INTO conflict_name FROM public.athletes WHERE event_id=r.event_id AND bib_number=new_bib AND id<>a.id LIMIT 1;
  IF FOUND THEN RAISE EXCEPTION 'O nº % já está em uso neste evento (%).', new_bib, conflict_name; END IF;
 END IF;
 SELECT name INTO actor FROM public.profiles WHERE id=auth.uid();
 IF _changes<>'{}'::jsonb THEN
 UPDATE public.athletes SET
 name=CASE WHEN _changes ? 'name' THEN btrim(_changes->>'name') ELSE name END,
 birth_date=CASE WHEN _changes ? 'birth_date' THEN nullif(_changes->>'birth_date','')::date ELSE birth_date END,
 gender=CASE WHEN _changes ? 'gender' THEN nullif(_changes->>'gender','') ELSE gender END,
 equipe=CASE WHEN _changes ? 'equipe' THEN nullif(_changes->>'equipe','') ELSE equipe END,
 city=CASE WHEN _changes ? 'city' THEN nullif(_changes->>'city','') ELSE city END,
 modality=CASE WHEN _changes ? 'modality' THEN nullif(_changes->>'modality','') ELSE modality END,
 category=CASE WHEN _changes ? 'category' THEN nullif(_changes->>'category','') ELSE category END,
 phone=CASE WHEN _changes ? 'phone' THEN nullif(_changes->>'phone','') ELSE phone END,
 email=CASE WHEN _changes ? 'email' THEN nullif(_changes->>'email','') ELSE email END,
 bib_number=CASE WHEN _changes ? 'bib_number' THEN new_bib ELSE bib_number END,
 shirt_size=CASE WHEN _changes ? 'shirt_size' THEN nullif(upper(btrim(_changes->>'shirt_size')),'') ELSE shirt_size END,
 custom_1=CASE WHEN _changes ? 'custom_1' THEN nullif(_changes->>'custom_1','') ELSE custom_1 END,
 custom_2=CASE WHEN _changes ? 'custom_2' THEN nullif(_changes->>'custom_2','') ELSE custom_2 END,
 custom_3=CASE WHEN _changes ? 'custom_3' THEN nullif(_changes->>'custom_3','') ELSE custom_3 END,
 custom_4=CASE WHEN _changes ? 'custom_4' THEN nullif(_changes->>'custom_4','') ELSE custom_4 END,
 custom_5=CASE WHEN _changes ? 'custom_5' THEN nullif(_changes->>'custom_5','') ELSE custom_5 END
 WHERE id=a.id RETURNING * INTO after_data;
 ELSE after_data:=a; END IF;
 UPDATE public.athlete_correction_requests SET status='resolved',resolved_at=now(),resolved_by=auth.uid(),resolved_by_name=actor,resolution_note=nullif(btrim(_note),'') WHERE id=r.id;
 INSERT INTO public.audit_logs(user_id,user_name,event_id,action,entity,entity_id,old_data,new_data) VALUES(auth.uid(),actor,r.event_id,'Pendência resolvida','athlete_correction_requests',r.id,jsonb_build_object('athlete',to_jsonb(a),'status','pending'),jsonb_build_object('athlete',to_jsonb(after_data),'status','resolved','note',_note));
END;
$function$;