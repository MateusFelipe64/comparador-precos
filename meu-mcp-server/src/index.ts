import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import { buscarOfertas, carregarOfertas, precoFinal } from "../../src/ofertas.js";

// Caminho fixo: quem chama a tool não escolhe o arquivo.
const ARQUIVO = fileURLToPath(new URL("../../dados/ofertas.json", import.meta.url));

const server = new McpServer({ name: "comparador-precos", version: "0.1.0" });

server.registerTool(
  "buscar_ofertas",
  {
    description:
      "Busca um produto no comparador e devolve as ofertas, da mais barata para a mais cara, já com o frete. " +
      "Use quando a pessoa perguntar onde comprar um produto ou quanto ele custa. As lojas são fictícias.",
    inputSchema: z.object({
      termo: z
        .string()
        .trim()
        .min(1)
        .max(60)
        .regex(/^[\p{L}\p{N} -]+$/u, "use só letras, números, espaço e hífen")
        .describe("Nome do produto ou parte dele. Ex.: barra de porta"),
    }),
  },
  async ({ termo }) => {
    const ofertas = buscarOfertas(carregarOfertas(ARQUIVO), termo);
    if (ofertas.length === 0) {
      // Texto fixo: repetir o termo devolveria ao agente uma ordem escondida nele.
      return { content: [{ type: "text", text: "Nenhuma oferta encontrada." }] };
    }
    const linhas = ofertas.map(
      (o) => `${o.produto} | ${o.loja} | R$ ${precoFinal(o).toFixed(2)} com frete | ${o.prazoDias} dias`,
    );
    return { content: [{ type: "text", text: linhas.join("\n") }] };
  },
);

await server.connect(new StdioServerTransport());
// Em server stdio não pode usar console.log: a saída padrão é o canal do protocolo.
console.error("comparador-precos no ar (stdio).");
