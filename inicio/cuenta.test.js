import { test } from "node:test";
import assert from "node:assert/strict";
import { diasParaNavidad, mensajeNavidad } from "./cuenta.js";

test("cuenta los días antes de Navidad", () => assert.equal(diasParaNavidad(new Date(2026, 10, 30)), 25));
test("devuelve cero en Navidad", () => assert.equal(diasParaNavidad(new Date(2026, 11, 25, 23)), 0));
test("pasa al año siguiente después de Navidad", () => assert.equal(diasParaNavidad(new Date(2026, 11, 26)), 364));
test("usa singular, plural y saludo", () => {
  assert.equal(mensajeNavidad(1), "Falta 1 día para Navidad");
  assert.equal(mensajeNavidad(2), "Faltan 2 días para Navidad");
  assert.equal(mensajeNavidad(0), "¡Hoy es Navidad!");
});
