import { expect, test } from "vitest";
import { buscarOfertas, carregarOfertas } from "../src/ofertas.js";

test("busca encontra o mesmo produto em todas as lojas que vendem", () => {
  const encontradas = buscarOfertas(carregarOfertas(), "barra de porta");
  const lojas = encontradas.map((oferta) => oferta.loja).sort();
  expect(lojas).toEqual(["Casa Boa", "Loja Azul", "Mercado Sol"]);
});

test("busca por produto que não existe devolve lista vazia", () => {
  expect(buscarOfertas(carregarOfertas(), "geladeira")).toEqual([]);
});
