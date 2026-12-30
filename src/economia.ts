import { precoFinal, type Oferta } from "./ofertas.js";

export function formatarReais(valor: number): string {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

// Diz onde comprar e quanto a pessoa economiza em relação à oferta mais cara.
export function mensagemDeEconomia(ofertas: Oferta[]): string {
  if (ofertas.length === 0) return "";

  const maisBarata = ofertas.reduce((a, b) => (precoFinal(b) < precoFinal(a) ? b : a));
  const maiorPreco = Math.max(...ofertas.map(precoFinal));
  const economia = maiorPreco - precoFinal(maisBarata);
  const melhor = `Melhor oferta: ${maisBarata.loja}, ${formatarReais(precoFinal(maisBarata))} com frete.`;

  if (economia === 0) return melhor;
  return `${melhor} Você economiza ${formatarReais(economia)}.`;
}
