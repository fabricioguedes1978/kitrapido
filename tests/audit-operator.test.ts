import { expect, test } from "bun:test";
import { auditOperatorName } from "../src/lib/audit-operator";

const profiles = [{ id: "carol", name: "Carol", email: "12345678900@equipe.cronochip.app" }];
test("exibe Carol no lugar do login técnico do operador", () => {
  expect(auditOperatorName({ user_id: "carol", user_name: profiles[0]?.email ?? null }, profiles)).toBe("Carol");
});
test("resolve nome ausente pelo identificador do operador", () => {
  expect(auditOperatorName({ user_id: "carol", user_name: null }, profiles)).toBe("Carol");
});
test("preserva o nome humano registrado no histórico", () => {
  expect(auditOperatorName({ user_id: "carol", user_name: "Carolina" }, profiles)).toBe("Carolina");
});
test("não inventa nome nem expõe login quando o perfil está indisponível", () => {
  expect(auditOperatorName({ user_id: "desconhecido", user_name: "12345678900@equipe.cronochip.app" }, profiles)).toBe("Operador não identificado");
});
test("não associa a outro perfil por email quando há identificador diferente", () => {
  expect(auditOperatorName({ user_id: "outro", user_name: profiles[0]?.email ?? null }, profiles)).toBe("Operador não identificado");
});