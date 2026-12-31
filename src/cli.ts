import { parseArgs } from "node:util";
import { mensagemDeEconomia } from "./economia.js";
import { buscarOfertas, carregarOfertas, filtrarPorPrazo } from "./ofertas.js";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { ate: { type: "string" } },
});

const termo = positionals.join(" ");
const ofertas = buscarOfertas(carregarOfertas(), termo);
const encontradas = values.ate === undefined ? ofertas : filtrarPorPrazo(ofertas, Number(values.ate));

if (encontradas.length === 0) {
  console.log(`Nenhuma oferta encontrada para "${termo}".`);
} else {
  console.table(encontradas);
  console.log(mensagemDeEconomia(encontradas));
}
