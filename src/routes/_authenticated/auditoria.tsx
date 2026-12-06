import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { useCurrentEvent } from "@/hooks/useEvents";
import { formatDateTime } from "@/lib/cronochip";
import { describeAuditRecord } from "@/lib/audit-description";
import { auditOperatorName, isOperatorName } from "@/lib/audit-operator";

export const Route = createFileRoute("/_authenticated/auditoria")({
  head: () => ({
    meta: [
      { title: "Auditoria — Kit Rápido" },
      { name: "description", content: "Registro de todas as ações realizadas na operação de entrega." },
      { property: "og:title", content: "Auditoria — Kit Rápido" },
      { property: "og:description", content: "Rastreabilidade completa de quem fez o quê e quando." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Auditoria,
});

function Auditoria() {
  const { event, eventId } = useCurrentEvent();
  const [term, setTerm] = useState("");

  const { data: logs = [] } = useQuery({
    queryKey: ["audit", eventId],
    enabled: !!eventId,
    queryFn: async () => {
      if (!eventId) return [];
      const { data, error } = await supabase
        .from("audit_logs")
        .select("id,user_id,user_name,action,entity,created_at,old_data,new_data")
        .eq("event_id", eventId)
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      const rows = data ?? [];
      const missingNames = rows.filter((log) => !isOperatorName(log.user_name));
      const ids = [...new Set(missingNames.flatMap((log) => log.user_id ? [log.user_id] : []))];
      const emails = [...new Set(missingNames.flatMap((log) => !log.user_id && log.user_name?.includes("@") ? [log.user_name.trim()] : []))];
      const [byId, byEmail] = await Promise.all([
        ids.length ? supabase.from("profiles").select("id,name,email").in("id", ids) : Promise.resolve({ data: [] }),
        emails.length ? supabase.from("profiles").select("id,name,email").in("email", emails) : Promise.resolve({ data: [] }),
      ]);
      const profiles = [...(byId.data ?? []), ...(byEmail.data ?? [])];
      return rows.map((log) => ({ ...log, operatorName: auditOperatorName(log, profiles), display: describeAuditRecord(log) }));
    },
  });

  const filteredLogs = useMemo(() => {
    const query = term
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("pt-BR");

    if (!query) return logs;

    return logs.filter((log) =>
      [log.operatorName, log.action, log.display.action, log.display.description].some((value) =>
        (value ?? "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLocaleLowerCase("pt-BR")
          .includes(query),
      ),
    );
  }, [logs, term]);

  return (
    <AppShell>
      <PageHeader title="Auditoria" subtitle={event?.name ?? ""} />
      <Input
        type="search"
        placeholder="Buscar por usuário, ação ou descrição"
        aria-label="Buscar registros de auditoria"
        className="mb-4 h-12"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
      />
      <Card>
        <CardContent className="overflow-x-auto p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data/hora</TableHead>
                <TableHead>Usuário</TableHead>
                <TableHead>Ação</TableHead>
                <TableHead>Descrição</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((l) => (
                <TableRow key={l.id}>
                  <TableCell className="numeric whitespace-nowrap">{formatDateTime(l.created_at)}</TableCell>
                  <TableCell className="min-w-[140px] max-w-[240px] whitespace-normal break-words">{l.operatorName}</TableCell>
                  <TableCell className="whitespace-nowrap font-medium">{l.display.action}</TableCell>
                  <TableCell className="min-w-[220px] max-w-[480px] whitespace-normal break-words">{l.display.description}</TableCell>
                </TableRow>
              ))}
              {filteredLogs.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-muted-foreground">
                    {term.trim()
                      ? "Nenhum registro encontrado para esta busca."
                      : "Nenhum registro de auditoria para este evento."}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
