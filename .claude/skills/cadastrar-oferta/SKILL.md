---
name: cadastrar-oferta
description: Cadastra ou corrige ofertas em dados/ofertas.json do comparador de preços. Use quando pedirem para adicionar um produto, incluir uma loja, mudar preço, frete ou prazo de entrega de uma oferta. Não use para mudar a busca ou o código em src/.
allowed-tools: Read, Edit(dados/ofertas.json), Bash(npm run validar)
---

# Cadastrar oferta

1. Leia `dados/ofertas.json` e veja se já existe oferta com o mesmo produto e a mesma loja.
2. Leia [reference.md](reference.md) para saber como preencher cada campo.
3. Se faltar preço, frete ou prazo no pedido, pergunte. Nunca invente valor.
4. Se a oferta já existe, altere a linha dela. Se não existe, adicione uma linha no fim da lista.
5. Rode `npm run validar`. Se aparecer problema, corrija e rode de novo.
6. Responda com a oferta gravada e o resultado da validação.
