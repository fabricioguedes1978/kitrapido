export function formatCorrectionEntry(observation: string, operatorName: string, at: Date): string {
  const timestamp = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Sao_Paulo",
  }).format(at).replace(",", "");
  const operator = operatorName.trim().replace(/\s+/g, " ");
  return `[${timestamp} - ${operator}]: ${observation.trim()}`;
}

export function appendCorrectionEntry(existing: string, entry: string): string {
  const history = existing.trimEnd();
  return history ? `${history}\n\n${entry}` : entry;
}
