# Registro da revisão por subagente — PR: https://github.com/MateusFelipe64/comparador-precos/pull/5

> Só preencha este arquivo DEPOIS de ter commitado o
> `REGISTRO-REVISAO-HUMANA.md`. Se você ainda não commitou aquele, pare —
> é a ordem que garante que o subagente não te ancorou antes de você olhar
> por conta própria.

**Horário em que rodei o primeiro subagente:** 14:23 (2026-12-31 14:23:32 -0300)

## Saída do `revisor-sinais-ia`

Cole a saída completa (ou o resumo, se for muito longa) abaixo, sem editar:

~~~~
## Achados — revisor-sinais-ia

**Aviso sobre a independência:** esta revisão não é totalmente independente. Sem eu pedir, o contexto que recebi ao ser iniciado trazia o texto da revisão humana (os dois achados, sobre `--ate cinco` e sobre os testes de entrada inválida). Também vi, no estado do git, os nomes de dois arquivos em `revisoes/` e o título do commit da revisão humana. Não abri a pasta, o commit nem comentários do PR. Nos achados 1 e 4, a coincidência com a revisão humana não vale como confirmação independente, embora eu tenha reproduzido o achado 1 rodando o programa.

### 1. [BLOQUEIA] Mascaramento de erro — `src/cli.ts:12`

```ts
filtrarPorPrazo(ofertas, Number(values.ate))
```

- **Problema:** o valor de `--ate` não é conferido. `--ate cinco` vira `NaN`, `--ate ""` vira `0` e `--ate=-1` é aceito. Nos três casos o programa responde `Nenhuma oferta encontrada para "barra de porta".` e termina com código 0.
- **Motivo:** quem digitou o prazo errado conclui que o produto não tem oferta.
- **Pergunta ao autor:** quais valores de prazo são válidos, e que mensagem a pessoa deve ver quando o valor não é válido? A correção deve vir com um teste. Pelo `CLAUDE.md`, a regra deve ficar em função pura em `src/`.

### 2. [NÃO BLOQUEIA] Mensagem que engana — `src/cli.ts:14-15`

- **Problema:** `fone --ate 2` responde `Nenhuma oferta encontrada para "fone".`, mas há ofertas de fone, só que com prazo maior.
- **Motivo:** o prazo é válido e a lista vazia está certa; falta a mensagem citar o prazo.
- **Pergunta ao autor:** a mensagem deveria dizer que não há oferta que chegue em até N dias?

### 3. [NÃO BLOQUEIA] Erro cru no terminal — `src/cli.ts:5-8`

- **Problema:** `--ate` sem número, `--ate -1` e uma opção digitada errada (`--até 5`) encerram o programa com o rastro de erro do Node, em inglês.
- **Motivo:** o erro aparece e nenhum resultado falso é mostrado; o ruim é a forma da mensagem.
- **Pergunta ao autor:** dá para tratar o erro do `parseArgs` e mostrar uma linha em português ensinando o uso?

### 4. [NÃO BLOQUEIA] Teste que prova (regra 4 da skill) — `tests/filtro-prazo.test.ts:8-20`

- **Problema:** os três testes cobrem as funções `filtrarPorPrazo` e `buscarOfertas`, mas nada testa a ligação de `--ate` em `src/cli.ts:12`. Se o filtro for retirado dessa linha, os testes novos continuam passando.
- **Motivo:** a regra do filtro em si está testada, inclusive o dia limite. O teste da entrada inválida deve entrar junto com a correção do achado 1.
- **Pergunta ao autor:** vale levar a leitura e a validação do prazo para `src/`, onde dá para testar?

### 5. [NÃO BLOQUEIA] Documentação — `README.md:11-15`

- **Problema:** o PR não documenta a opção `--ate`; o README só mostra a busca simples.
- **Motivo:** não muda o comportamento do programa.
- **Pergunta ao autor:** quer incluir um exemplo, como `npm start -- "fone" --ate 5`?

## O que conferi e não deu achado

- **Preço final:** o PR não cria comparação de preço nova; a ordenação continua usando `precoFinal`, e o filtro mantém a ordem.
- **Dinheiro é número:** a oferta nova em `dados/ofertas.json` usa números. `npm run validar` conferiu 8 ofertas sem problema.
- **Lojas fictícias:** a oferta nova é da Casa Boa, loja que já existia nos dados. Não há scraping.
- **Outros sinais do checklist:** não achei Classe Deus, Miragem Modular, Camada de Passagem, nome genérico, duplicação, defensividade sem necessidade nem fronteira dissolvida no que mudou.

Não rodei de novo lint, type check, build nem testes; usei a informação de que já passaram. Não alterei arquivos, não fiz commit e não publiquei nada.

## Resumo

5 achados, 1 bloqueia (o achado 1).

~~~~

## Saída do `revisor-seguranca-ia`

~~~~
## Aviso: esta revisão não é totalmente independente

Antes de eu começar, o contexto copiado da sessão principal já trazia o texto da revisão humana: os dois achados (a entrada "cinco" no `--ate` e a falta de testes para entrada inválida). O histórico inicial do git também mostrava o título do commit dessa revisão e os nomes de dois arquivos não versionados em `revisoes/`.

Não abri `revisoes/`, nem o commit que a criou, nem comentários do PR. Mesmo assim, onde os meus achados 1 e 3 coincidirem com os da pessoa, **não conte como confirmação independente**. Rodei o programa para conferir o comportamento, mas já sabia o que procurar.

## Achados: revisor-seguranca-ia com as regras de revisar-pr

### 1. [BLOQUEIA] Prazo inválido é respondido como "nenhuma oferta". `src/cli.ts`, linha 12 (mensagem na linha 15)
**Problema:** o valor passa por `Number()` sem validação. Com `--ate cinco`, `--ate ""`, `--ate=-1`, `--ate 0` ou `--ate 2.5`, a resposta é `Nenhuma oferta encontrada para "barra de porta".` e o programa termina com código 0.
- `cinco` vira `NaN`, e nenhuma comparação com `NaN` é verdadeira.
- Texto vazio vira `0`.

**Motivo:** existem ofertas, mas a pessoa é levada a achar que não há nenhuma. O correto é avisar que o prazo precisa ser um número inteiro a partir de 1, a mesma regra que `src/validacao.ts` (linha 10) aplica a `prazoDias`.

### 2. [BLOQUEIA] Erro de digitação na opção derruba o programa com erro técnico. `src/cli.ts`, linhas 5 a 8
**Problema:** `parseArgs` lança exceção, sem tratamento, nestes três casos, todos com código de saída 1 e a pilha do Node na tela:
- `--ate` sem número: `ERR_PARSE_ARGS_INVALID_OPTION_VALUE ... argument missing`
- `--ate -1`: `Option '--ate' argument is ambiguous`
- `--até 5`, com acento: `ERR_PARSE_ARGS_UNKNOWN_OPTION`

**Motivo:** são erros comuns de digitação, e a pessoa recebe uma mensagem em inglês que não diz como usar a opção.

### 3. [BLOQUEIA] A opção `--ate` e a validação do prazo não têm teste. `tests/filtro-prazo.test.ts`, linhas 1 a 20; `src/cli.ts`, linha 12
**Problema:** os três testes chamam só `filtrarPorPrazo` e `buscarOfertas`, com números válidos. Pela leitura do código (não apaguei nada para provar), se a ligação do `--ate` na linha 12 do `cli.ts` for removida, nenhum desses testes falha. Não há teste para entrada inválida.

**Motivo:** a regra 4 do projeto pede um teste que falhe se a regra nova for apagada. A conversão e a validação do prazo deveriam estar em função pura em `src/`, com teste, como manda o `CLAUDE.md`, e não no `cli.ts`. Isso se resolve junto com o achado 1.

### 4. [NÃO BLOQUEIA] A mensagem de lista vazia não fala do prazo. `src/cli.ts`, linha 15
**Problema:** `"fone" --ate 2` responde `Nenhuma oferta encontrada para "fone".`, mas há ofertas de fone, só que com prazo de 4 dias ou mais.

**Motivo:** a resposta está certa para o filtro, mas pode confundir. Vale dizer "nenhuma oferta chega em até 2 dias".

## O que conferi e não deu achado

**Riscos de segurança**
- **Prompt injection:** não há chamada de modelo nem de ferramenta no diff.
- **Saída sem tratamento:** não há `exec`, `eval`, escrita de arquivo, HTML nem SQL. O termo digitado só é impresso no terminal.
- **MCP de terceiros:** o diff não traz configuração de MCP.
- **Pacote inventado:** `package.json` não mudou. `parseArgs` vem de `node:util`, que é do próprio Node, então não rodei `npm view`.

**Regras do projeto**
- **Preço final:** a ordenação continua usando `precoFinal`, e o filtro mantém a ordem.
- **Dinheiro é número:** a oferta nova (`dados/ofertas.json`, linha 9) usa números. O validador respondeu `8 ofertas conferidas, nenhum problema.`
- **Lojas fictícias:** a oferta nova é da Casa Boa, que já existia. Não há scraping.
- **Limite do prazo:** `<=` inclui o dia limite (`src/ofertas.ts`, linha 37), e há teste para isso.

Não rodei de novo lint, type check, build nem testes, porque você informou que já passaram. Rodei o `src/cli.ts` com as entradas acima e o `src/validar-dados.ts`. Não alterei arquivos, não fiz commit e não publiquei nada.

## Resumo
4 achados, 3 bloqueiam (1, 2 e 3). Nenhum é dos quatro riscos de segurança; são de comportamento e das regras do projeto. Os três que bloqueiam podem ser corrigidos juntos: validar o prazo em uma função em `src/`, mostrar uma mensagem clara no `cli.ts` e testar os casos inválidos.

Arquivos citados, em `C:\Users\mateu\Projetos\comparador-precos\`: `src\cli.ts`, `src\ofertas.ts`, `src\validacao.ts`, `tests\filtro-prazo.test.ts`, `dados\ofertas.json`.
~~~~

## Commit deste arquivo

Depois de colar as duas saídas, commit este arquivo também. `git log
--oneline` agora mostra dois commits, na ordem: primeiro o registro humano,
depois este. Essa ordem é o entregável — não o conteúdo sozinho.
