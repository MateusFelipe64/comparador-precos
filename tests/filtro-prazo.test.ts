import { expect, test } from "vitest";
import { buscarOfertas, filtrarPorPrazo } from "../src/ofertas.js";

const lojaAzul = { produto: "Barra", loja: "Loja Azul", preco: 89.9, frete: 25, prazoDias: 5 };
const mercadoSol = { produto: "Barra", loja: "Mercado Sol", preco: 99.9, frete: 0, prazoDias: 9 };
const casaBoa = { produto: "Barra", loja: "Casa Boa", preco: 94.5, frete: 12.5, prazoDias: 3 };

test("filtro mostra só as ofertas que chegam até o prazo, incluindo o dia limite", () => {
  expect(filtrarPorPrazo([lojaAzul, mercadoSol, casaBoa], 5)).toEqual([lojaAzul, casaBoa]);
});

test("busca com filtro continua da mais barata para a mais cara, com frete", () => {
  const encontradas = buscarOfertas([lojaAzul, mercadoSol, casaBoa], "barra");

  expect(filtrarPorPrazo(encontradas, 5)).toEqual([casaBoa, lojaAzul]);
});

test("filtro devolve lista vazia quando nenhuma oferta chega no prazo", () => {
  expect(filtrarPorPrazo([lojaAzul, mercadoSol, casaBoa], 2)).toEqual([]);
});
