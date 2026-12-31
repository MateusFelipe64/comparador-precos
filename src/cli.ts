import { mensagemDeEconomia } from "./economia.js";
import { lerEntrada, mensagemSemOferta } from "./entrada.js";
import { buscarOfertas, carregarOfertas, filtrarPorPrazo } from "./ofertas.js";

const entrada = lerEntrada(process.argv.slice(2));

if ("erro" in entrada) {
  console.error(entrada.erro);
  process.exitCode = 1;
} else {
  const { termo, prazoMaximo } = entrada;
  const ofertas = buscarOfertas(carregarOfertas(), termo);
  const encontradas = prazoMaximo === undefined ? ofertas : filtrarPorPrazo(ofertas, prazoMaximo);

  if (encontradas.length === 0) {
    console.log(mensagemSemOferta(termo, ofertas, prazoMaximo));
  } else {
    console.table(encontradas);
    console.log(mensagemDeEconomia(encontradas));
  }
}
