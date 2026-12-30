import { mensagemDeEconomia } from "./economia.js";
import { buscarOfertas, carregarOfertas } from "./ofertas.js";

const termo = process.argv.slice(2).join(" ");
const encontradas = buscarOfertas(carregarOfertas(), termo);

if (encontradas.length === 0) {
  console.log(`Nenhuma oferta encontrada para "${termo}".`);
} else {
  console.table(encontradas);
  console.log(mensagemDeEconomia(encontradas));
}
