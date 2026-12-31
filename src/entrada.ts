import { parseArgs } from "node:util";
import type { Oferta } from "./ofertas.js";

export type Entrada = { termo: string; prazoMaximo?: number } | { erro: string };

export const AVISO_DE_USO =
  'Depois de --ate, informe um número inteiro de dias, a partir de 1. Exemplo: npm start -- "barra de porta" --ate 5';

// Separa o que a pessoa digitou em produto e prazo. Se não der para entender, devolve o aviso de uso.
export function lerEntrada(argumentos: string[]): Entrada {
  try {
    const { values, positionals } = parseArgs({
      args: argumentos,
      allowPositionals: true,
      options: { ate: { type: "string" } },
    });
    const termo = positionals.join(" ");
    if (values.ate === undefined) return { termo };

    const prazoMaximo = Number(values.ate);
    if (!Number.isInteger(prazoMaximo) || prazoMaximo < 1) return { erro: AVISO_DE_USO };
    return { termo, prazoMaximo };
  } catch {
    // parseArgs lança erro quando falta o número ou quando a opção não existe.
    return { erro: AVISO_DE_USO };
  }
}

// Diferencia "o produto não existe" de "o produto existe, mas não chega no prazo".
export function mensagemSemOferta(termo: string, ofertasSemFiltro: Oferta[], prazoMaximo?: number): string {
  if (ofertasSemFiltro.length === 0 || prazoMaximo === undefined) {
    return `Nenhuma oferta encontrada para "${termo}".`;
  }
  const dias = prazoMaximo === 1 ? "1 dia" : `${prazoMaximo} dias`;
  return `Há ofertas para "${termo}", mas nenhuma chega em até ${dias}.`;
}
