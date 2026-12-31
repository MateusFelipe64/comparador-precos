import { expect, test } from "vitest";
import { AVISO_DE_USO, lerEntrada, mensagemSemOferta } from "../src/entrada.js";

test("lê o produto e o prazo máximo", () => {
  expect(lerEntrada(["barra de porta", "--ate", "5"])).toEqual({ termo: "barra de porta", prazoMaximo: 5 });
});

test("sem --ate, a busca não tem prazo máximo", () => {
  expect(lerEntrada(["barra", "de", "porta"])).toEqual({ termo: "barra de porta" });
});

test.each([
  ["texto no lugar do número", ["fone", "--ate", "cinco"]],
  ["--ate sem número", ["fone", "--ate"]],
  ["prazo vazio", ["fone", "--ate", ""]],
  ["prazo zero", ["fone", "--ate", "0"]],
  ["prazo negativo", ["fone", "--ate", "-1"]],
  ["prazo quebrado", ["fone", "--ate", "2.5"]],
  ["--até com acento", ["fone", "--até", "5"]],
])("%s devolve o aviso de uso", (_caso, argumentos) => {
  expect(lerEntrada(argumentos)).toEqual({ erro: AVISO_DE_USO });
});

test("avisa quando o produto existe, mas não chega no prazo", () => {
  const fone = { produto: "Fone", loja: "Loja Azul", preco: 129.9, frete: 0, prazoDias: 4 };

  expect(mensagemSemOferta("fone", [fone], 2)).toBe('Há ofertas para "fone", mas nenhuma chega em até 2 dias.');
  expect(mensagemSemOferta("fone", [fone], 1)).toBe('Há ofertas para "fone", mas nenhuma chega em até 1 dia.');
});

test("avisa quando o produto não existe, com ou sem prazo", () => {
  expect(mensagemSemOferta("geladeira", [])).toBe('Nenhuma oferta encontrada para "geladeira".');
  expect(mensagemSemOferta("geladeira", [], 2)).toBe('Nenhuma oferta encontrada para "geladeira".');
});
