import { expect, test } from "vitest";
import { problemasDaOferta } from "../src/validacao.js";

const ofertaCerta = { produto: "Caneca", loja: "Casa Boa", preco: 20, frete: 0, prazoDias: 3 };

test("oferta certa não tem problemas", () => {
  expect(problemasDaOferta(ofertaCerta)).toEqual([]);
});

test("oferta com todos os campos errados aponta cada problema", () => {
  const errada = { produto: "", loja: "", preco: 0, frete: -1, prazoDias: 1.5 };
  expect(problemasDaOferta(errada)).toEqual([
    "produto está vazio",
    "loja está vazia",
    "preco deve ser maior que zero",
    "frete não pode ser negativo",
    "prazoDias deve ser um número inteiro a partir de 1",
  ]);
});

test("prazo de 1 dia é aceito", () => {
  expect(problemasDaOferta({ ...ofertaCerta, prazoDias: 1 })).toEqual([]);
});
