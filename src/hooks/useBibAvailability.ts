import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { canSaveBib, findBibConflict, type BibMatch } from "@/lib/bib-availability";

export function useBibAvailability(eventId: string | null | undefined, athleteId: string | null, bib: string, active: boolean) {
  const number = bib.trim();
  const query = useQuery({
    queryKey: ["bib-availability", eventId, athleteId, number],
    enabled: active && !!eventId && !!number,
    staleTime: 0,
    retry: false,
    queryFn: async () => {
      if (!eventId || !number) throw new Error("Informe o número e selecione o evento.");
      const { data, error } = await supabase.from("athletes").select("id,name,bib_number").eq("event_id", eventId).eq("bib_number", number);
      if (error) throw error;
      return findBibConflict(data as BibMatch[], number, athleteId);
    },
  });
  const conflict = query.data ?? null;
  const checked = active && query.isSuccess && !query.isFetching;
  return {
    canSave: canSaveBib(number, checked, conflict),
    message: !number ? "Informe o número de peito." : query.isError ? "Não foi possível verificar o número. Tente novamente." : !checked ? "Verificando número…" : conflict ? `O nº ${number} já está em uso neste evento (${conflict.name}).` : "Nº liberado",
    conflict, isError: query.isError, checked, retry: query.refetch,
  };
}