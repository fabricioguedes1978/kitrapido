import { useState } from "react";
import { toast } from "sonner";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useCorrectionAccess } from "@/hooks/useCorrectionAccess";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

export function CorrectionRequestDialog({ athlete, open, onOpenChange }: {
  athlete: { id: string; event_id: string; name: string };
  open: boolean; onOpenChange: (open: boolean) => void;
}) {
  const { user, profile } = useAuth();
  const qc = useQueryClient();
  const canSubmit = useCorrectionAccess(athlete.event_id);
  const [observation, setObservation] = useState("");
  const [saving, setSaving] = useState(false);
  const { data: existing = null, isPending, isError, refetch } = useQuery({
    queryKey: ["open-correction-request", athlete.event_id, athlete.id],
    enabled: open,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_open_athlete_correction", {
        _event_id: athlete.event_id,
        _athlete_id: athlete.id,
      }).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  async function submit() {
    if (!user || !profile || saving || isPending || isError || observation.trim().length < 3) return;
    if (!canSubmit) { toast.error("O prazo para registrar pendências neste evento encerrou."); return; }
    if (!navigator.onLine) { toast.error("Conecte-se à internet para enviar a pendência."); return; }
    setSaving(true);
    try {
      const { data, error } = await supabase.rpc("submit_athlete_correction", {
        _event_id: athlete.event_id,
        _athlete_id: athlete.id,
        _observation: observation.trim(),
      }).single();
      if (error) throw error;
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["correction-requests", athlete.event_id] }),
        qc.invalidateQueries({ queryKey: ["open-correction-request", athlete.event_id, athlete.id] }),
      ]);
      setObservation("");
      onOpenChange(false);
      toast.success(data.appended ? "Observação adicionada ao histórico da pendência." : "Pendência enviada ao gerente e administrador.");
    } catch (error) {
      toast.error("Não foi possível enviar a pendência.", {
        description: error && typeof error === "object" && "message" in error ? String(error.message) : "Tente novamente.",
      });
    } finally { setSaving(false); }
  }

  return <Dialog open={open} onOpenChange={(next) => { if (!saving) onOpenChange(next); }}>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>{existing ? "Complementar pendência" : "Registrar pendência"}</DialogTitle>
        <DialogDescription>{athlete.name}</DialogDescription>
      </DialogHeader>
      {isPending ? <p className="text-sm text-muted-foreground">Verificando se já existe uma pendência aberta…</p> : isError ? <div className="space-y-3">
        <p className="text-sm text-destructive">Não foi possível verificar o histórico deste atleta.</p>
        <Button type="button" variant="outline" size="sm" onClick={() => void refetch()}>Tentar novamente</Button>
      </div> : existing ? <div className="space-y-2 rounded-md border bg-muted/30 p-3">
        <p className="text-sm font-semibold">Este atleta já possui uma pendência em aberto.</p>
        <p className="text-sm text-muted-foreground">A nova observação será adicionada ao final deste histórico:</p>
        <p className="max-h-48 overflow-y-auto whitespace-pre-wrap break-words text-sm">{existing.observation}</p>
      </div> : null}
      <div className="space-y-2">
        <Label htmlFor="correction-observation">{existing ? "Nova observação" : "Observação / correção solicitada"}</Label>
        <Textarea id="correction-observation" disabled={!canSubmit || saving || isPending || isError} value={observation} onChange={(e) => setObservation(e.target.value)} maxLength={2000} rows={5} placeholder="Ex.: nascimento correto: 15/03/1990; equipe: Corredores Unidos." />
        {!canSubmit && <p className="text-sm text-destructive">Prazo para registrar pendências encerrado.</p>}
      </div>
      <DialogFooter>
        <Button variant="outline" disabled={saving} onClick={() => onOpenChange(false)}>Cancelar</Button>
        <Button disabled={!canSubmit || saving || isPending || isError || observation.trim().length < 3} onClick={() => void submit()}>
          {saving ? "Enviando…" : existing ? "Adicionar ao histórico" : "Enviar pendência"}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>;
}
