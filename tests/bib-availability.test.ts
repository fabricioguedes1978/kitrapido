import { describe, expect, test } from "bun:test";
import { canSaveBib, findBibConflict } from "../src/lib/bib-availability";

describe("troca de número de peito", () => {
  const rows = [{ id: "atleta-a", name: "Ana", bib_number: "500" }, { id: "atleta-b", name: "Bruno", bib_number: "250" }];
  test("bloqueia trocar 500 por 250 quando outro atleta usa 250", () => {
    const conflict = findBibConflict(rows, "250", "atleta-a");
    expect(conflict?.name).toBe("Bruno");
    expect(canSaveBib("250", true, conflict)).toBe(false);
  });
  test("libera 250 quando não pertence a outro atleta", () => {
    const conflict = findBibConflict(rows.slice(0, 1), "250", "atleta-a");
    expect(canSaveBib("250", true, conflict)).toBe(true);
  });
  test("permite manter o número 500 do próprio atleta", () => {
    expect(canSaveBib("500", true, findBibConflict(rows, "500", "atleta-a"))).toBe(true);
  });
  test("bloqueia salvar enquanto a verificação não concluiu", () => {
    expect(canSaveBib("250", false, null)).toBe(false);
  });
  test("bloqueia número vazio", () => {
    expect(canSaveBib(" ", true, null)).toBe(false);
  });
});