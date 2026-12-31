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

export function precoFinal(oferta: Oferta): number {
  return oferta.preco + oferta.frete;
}

// "Térmica" vira "termica": separa o acento da letra e apaga o acento.
function simplificar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function buscarOfertas(ofertas: Oferta[], termo: string): Oferta[] {
  const procurado = simplificar(termo.trim());
  if (procurado === "") return [];

  return ofertas
    .filter((oferta) => simplificar(oferta.produto).includes(procurado))
    .sort((a, b) => precoFinal(a) - precoFinal(b));
}

export function filtrarPorPrazo(ofertas: Oferta[], prazoMaximo: number): Oferta[] {
  return ofertas.filter((oferta) => oferta.prazoDias <= prazoMaximo);
}
