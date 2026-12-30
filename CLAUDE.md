# Comparador de preços

## Contexto
Programa de terminal que mostra o preço do mesmo produto em várias lojas.
As lojas e os preços são fictícios e ficam em `dados/ofertas.json`. Não fazemos scraping de lojas reais.

## Convenções
- Nomes de funções, variáveis e campos em português, do vocabulário de compras (`oferta`, `loja`, `frete`).
- A regra fica em função pura em `src/` e tem teste em `tests/`. O `src/cli.ts` só lê a busca e mostra o resultado.
- Dinheiro é número em reais (`89.9`), nunca texto (`"R$ 89,90"`).

## Comandos
- `npm install`: instala as dependências
- `npm start -- "barra de porta"`: faz uma busca
- `npm test`: roda os testes
- `npm run validar`: confere os dados de `dados/ofertas.json`
- `npm run verify`: roda lint, type check, build e testes com cobertura. Rode antes de cada push
