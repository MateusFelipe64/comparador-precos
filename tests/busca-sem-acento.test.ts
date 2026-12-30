import { expect, test } from "vitest";
import { buscarOfertas } from "../src/ofertas.js";

test("busca sem acento encontra produto com acento", () => {
  const ofertas = [
    { produto: "Garrafa térmica 1 litro", loja: "Casa Boa", preco: 59.9, frete: 15, prazoDias: 6 },
  ];

  expect(buscarOfertas(ofertas, "garrafa termica")).toEqual(ofertas);
});
