---
name: revisar-pr
description: Regras de revisão de pull request do comparador de preços. Use ao revisar um diff ou PR deste projeto, junto com os agentes revisor-sinais-ia e revisor-seguranca-ia.
allowed-tools: Read, Grep, Glob, Bash(git diff *), Bash(git log *)
---

# Revisar PR do comparador

Olhe só o que mudou em `git diff main...HEAD`. Além do seu checklist, confira:

1. **Preço final:** toda comparação de preço usa `precoFinal`, que soma o frete. Comparar só `preco` engana quem compra.
2. **Dinheiro é número:** nenhum campo novo guarda `"R$ 89,90"` como texto.
3. **Lojas fictícias:** o PR não traz loja real nem scraping.
4. **Teste que prova:** cada regra nova tem um teste que falha se a regra for apagada.

Para cada achado, diga arquivo e linha, o problema, e se bloqueia ou não, com uma frase de motivo. Se não achar nada, diga isso. Não invente achado para preencher a lista.
