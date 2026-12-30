import type { Oferta } from "./ofertas.js";

// Devolve a lista de problemas da oferta. Lista vazia = oferta certa.
export function problemasDaOferta(oferta: Oferta): string[] {
  const problemas: string[] = [];
  if (!oferta.produto) problemas.push("produto está vazio");
  if (!oferta.loja) problemas.push("loja está vazia");
  if (!(oferta.preco > 0)) problemas.push("preco deve ser maior que zero");
  if (!(oferta.frete >= 0)) problemas.push("frete não pode ser negativo");
  if (!Number.isInteger(oferta.prazoDias) || oferta.prazoDias < 1) {
    problemas.push("prazoDias deve ser um número inteiro a partir de 1");
  }
  return problemas;
}
