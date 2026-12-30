import { readFileSync } from "node:fs";

export type Oferta = {
  produto: string;
  loja: string;
  preco: number;
  frete: number;
  prazoDias: number;
};

export function carregarOfertas(caminho = "dados/ofertas.json"): Oferta[] {
  return JSON.parse(readFileSync(caminho, "utf-8")) as Oferta[];
}

export function buscarOfertas(ofertas: Oferta[], termo: string): Oferta[] {
  const procurado = termo.toLowerCase();
  return ofertas.filter((oferta) => oferta.produto.toLowerCase().includes(procurado));
}
