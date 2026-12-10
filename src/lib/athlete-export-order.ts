export type AthleteExportOrder = "number" | "name";
export const DEFAULT_ATHLETE_EXPORT_ORDER: AthleteExportOrder = "number";

type ExportAthlete = { id: string; name: string; bib_number: string | null };
const names = new Intl.Collator("pt-BR", { sensitivity: "base" });
const numbers = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });

export function sortAthletesForExport<T extends ExportAthlete>(
  athletes: readonly T[],
  order: AthleteExportOrder = DEFAULT_ATHLETE_EXPORT_ORDER,
): T[] {
  return [...athletes].sort((a, b) => {
    if (order === "number") {
      const first = a.bib_number?.trim() ?? "";
      const second = b.bib_number?.trim() ?? "";
      if (!first && second) return 1;
      if (first && !second) return -1;
      const comparison = numbers.compare(first, second);
      if (comparison) return comparison;
    }
    return names.compare(a.name.trim(), b.name.trim()) || a.id.localeCompare(b.id);
  });
}