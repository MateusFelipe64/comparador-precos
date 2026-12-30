# MCP server do comparador de preços

Demos ao assistente de IA uma ferramenta que procura um produto na nossa lista e mostra onde ele sai mais barato, já com o frete. Assim a pessoa pergunta em português e recebe a resposta sem abrir a lista. A ferramenta só lê: ela não muda preço, não apaga oferta e não abre nenhum outro arquivo. Mesmo que alguém tente enganar o assistente, ela não tem como fazer isso, porque esse poder não existe no código.

## Como usar

```bash
npm install
npm run build
claude mcp add --transport stdio comparador-precos -- node build/index.js
```

Depois, no Claude Code, use `/mcp` para conferir a conexão e pergunte: "onde a barra de porta sai mais barata?"

- [DECISAO-ESCOPO.md](DECISAO-ESCOPO.md): o que a ferramenta pode e não pode fazer
- [LOG-INJECTION-TEMPLATE.md](LOG-INJECTION-TEMPLATE.md): os ataques, antes e depois da correção
