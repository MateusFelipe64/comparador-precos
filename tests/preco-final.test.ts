import { expect, test } from "vitest";
import { buscarOfertas } from "../src/ofertas.js";

test("oferta com menor preço final aparece primeiro", () => {
  const ofertas = [
    { produto: "Barra", loja: "Loja Azul", preco: 89.9, frete: 25, prazoDias: 5 },
    { produto: "Barra", loja: "Mercado Sol", preco: 99.9, frete: 0, prazoDias: 9 },
  ];

  const lojas = buscarOfertas(ofertas, "barra").map((oferta) => oferta.loja);

  expect(lojas).toEqual(["Mercado Sol", "Loja Azul"]);
});
