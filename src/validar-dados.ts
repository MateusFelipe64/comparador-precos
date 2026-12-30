import { carregarOfertas } from "./ofertas.js";
import { problemasDaOferta } from "./validacao.js";

const ofertas = carregarOfertas();
let erros = 0;

ofertas.forEach((oferta, posicao) => {
  for (const problema of problemasDaOferta(oferta)) {
    console.error(`Oferta ${posicao + 1} (${oferta.produto} / ${oferta.loja}): ${problema}`);
    erros++;
  }
});

if (erros > 0) process.exit(1);
console.log(`${ofertas.length} ofertas conferidas, nenhum problema.`);
