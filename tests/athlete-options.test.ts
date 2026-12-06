import { describe, expect, it } from "bun:test";
import { uniqueAthleteOptions } from "../src/lib/athlete-options";

describe("opções dos campos do atleta", () => {
  it("oferece os valores usados no evento sem repetições ou espaços excedentes", () => {
    expect(uniqueAthleteOptions([" NÃO ", "SIM", "NÃO", "", null, undefined])).toEqual(["NÃO", "SIM"]);
  });

  it("mantém valores diferentes disponíveis para seleção", () => {
    expect(uniqueAthleteOptions(["CORRIDA 7K", "CORRIDA 5K", "CAMINHADA"])).toEqual([
      "CAMINHADA",
      "CORRIDA 5K",
      "CORRIDA 7K",
    ]);
  });
});
