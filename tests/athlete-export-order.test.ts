import { describe, expect, it } from "bun:test";
import { DEFAULT_ATHLETE_EXPORT_ORDER, sortAthletesForExport } from "../src/lib/athlete-export-order";

const athlete = (bib: string | null, name = "Atleta") => ({ id: `${bib}-${name}`, name, bib_number: bib });

describe("ordenação da exportação de atletas", () => {
  it("usa ordem numérica como padrão e ordena do menor para o maior", () => {
    expect(DEFAULT_ATHLETE_EXPORT_ORDER).toBe("number");
    expect(sortAthletesForExport([athlete("10"), athlete("2"), athlete("1")]).map((a) => a.bib_number)).toEqual(["1", "2", "10"]);
  });

  it("preserva os traços e ordena os números de equipe naturalmente", () => {
    const bibs = ["11", "2-2", "1-10", "2-1", "1-2", "1-1"];
    expect(sortAthletesForExport(bibs.map((bib) => athlete(bib)), "number").map((a) => a.bib_number)).toEqual(["1-1", "1-2", "1-10", "2-1", "2-2", "11"]);
  });

  it("ordena nomes de A a Z ignorando acentos e maiúsculas", () => {
    const rows = [athlete("1", "Carlos"), athlete("2", "bruno"), athlete("3", "Álvaro"), athlete("4", "ana")];
    expect(sortAthletesForExport(rows, "name").map((a) => a.name)).toEqual(["Álvaro", "ana", "bruno", "Carlos"]);
  });

  it("coloca números ausentes no final sem alterar a lista original", () => {
    const rows = [athlete(null, "Ana"), athlete("2", "Bruno"), athlete("", "Carlos")];
    expect(sortAthletesForExport(rows).map((a) => a.bib_number)).toEqual(["2", null, ""]);
    expect(rows.map((a) => a.bib_number)).toEqual([null, "2", ""]);
  });
});