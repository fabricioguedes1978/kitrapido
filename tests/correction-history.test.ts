import { describe, expect, it } from "bun:test";
import { appendCorrectionEntry, formatCorrectionEntry } from "../src/lib/correction-history";

describe("histórico de pendências", () => {
  it("acrescenta a nova observação ao final com data, hora e nome do operador", () => {
    const previous = "[05/12/2026 21:15 - Mariana]: Atleta solicitou troca para camisa tamanho G.";
    const entry = formatCorrectionEntry(
      "Atleta informou também que a categoria correta é 30 a 39 anos.",
      "Carlos",
      new Date("2026-12-06T01:10:00.000Z"),
    );

    expect(appendCorrectionEntry(previous, entry)).toBe(
      `${previous}\n\n[05/12/2026 22:10 - Carlos]: Atleta informou também que a categoria correta é 30 a 39 anos.`,
    );
  });

  it("inicia o histórico com o identificador do primeiro operador", () => {
    expect(formatCorrectionEntry("Trocar numeral por 628", "RENAN PORTES", new Date("2026-12-05T12:57:00.000Z"))).toBe(
      "[05/12/2026 09:57 - RENAN PORTES]: Trocar numeral por 628",
    );
  });

  it("preserva o texto anterior sem apagar ou substituir solicitações", () => {
    expect(appendCorrectionEntry("Primeira solicitação", "Segunda solicitação")).toBe(
      "Primeira solicitação\n\nSegunda solicitação",
    );
  });

  it("evita espaços excedentes entre as observações", () => {
    expect(appendCorrectionEntry("Primeira solicitação\n\n", "Segunda solicitação")).toBe(
      "Primeira solicitação\n\nSegunda solicitação",
    );
  });
});
