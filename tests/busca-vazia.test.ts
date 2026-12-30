import { expect, test } from "vitest";
import { buscarOfertas } from "../src/ofertas.js";

test("busca vazia não mostra nenhuma oferta", () => {
  const ofertas = [
    { produto: "Caneca", loja: "Casa Boa", preco: 20, frete: 5, prazoDias: 3 },
  ];

  expect(buscarOfertas(ofertas, "")).toEqual([]);
  expect(buscarOfertas(ofertas, "   ")).toEqual([]);
});

test("busca ignora espaços sobrando no começo e no fim", () => {
  const ofertas = [
    { produto: "Caneca", loja: "Casa Boa", preco: 20, frete: 5, prazoDias: 3 },
  ];

  expect(buscarOfertas(ofertas, "  caneca  ")).toEqual(ofertas);
});
