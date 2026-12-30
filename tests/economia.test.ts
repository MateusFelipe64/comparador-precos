import { expect, test } from "vitest";
import { formatarReais, mensagemDeEconomia } from "../src/economia.js";

const mercadoSol = { produto: "Barra", loja: "Mercado Sol", preco: 99.9, frete: 0, prazoDias: 9 };
const lojaAzul = { produto: "Barra", loja: "Loja Azul", preco: 89.9, frete: 25, prazoDias: 5 };

test("formata o valor como preço em reais", () => {
  expect(formatarReais(99.9)).toBe("R$ 99,90");
});

test("mensagem aponta a loja mais barata com frete e quanto se economiza", () => {
  expect(mensagemDeEconomia([lojaAzul, mercadoSol])).toBe(
    "Melhor oferta: Mercado Sol, R$ 99,90 com frete. Você economiza R$ 15,00.",
  );
});

test("mensagem não fala de economia quando só existe uma oferta", () => {
  expect(mensagemDeEconomia([mercadoSol])).toBe("Melhor oferta: Mercado Sol, R$ 99,90 com frete.");
});

test("sem ofertas não há mensagem", () => {
  expect(mensagemDeEconomia([])).toBe("");
});
