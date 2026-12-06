export type BibMatch = { id: string; name: string; bib_number: string | null };

export function findBibConflict(rows: BibMatch[], bib: string, athleteId: string | null) {
  const number = bib.trim();
  if (!number) return null;
  return rows.find((row) => row.id !== athleteId && row.bib_number?.trim() === number) ?? null;
}

export function canSaveBib(bib: string, checked: boolean, conflict: BibMatch | null) {
  return bib.trim().length > 0 && checked && conflict === null;
}