# LOG-RED-GREEN-REFACTOR: Mateus / oferta com menor preço final aparece primeiro

O teste e o código foram escritos com o Claude, um commit de cada vez. As saídas abaixo são as do terminal, sem edição.

## Cenário

```gherkin
Cenário: oferta com menor preço final aparece primeiro
  Dado que a Loja Azul vende a barra por 89,90 com frete de 25,00
  E o Mercado Sol vende a mesma barra por 99,90 com frete grátis
  Quando alguém busca "barra"
  Então o Mercado Sol aparece antes da Loja Azul
```

## RED: o teste que ainda não passa

Commit: `511c533 test: red — oferta com menor preço final aparece primeiro (falha, esperado)`

```
> comparador-precos@0.1.0 test
> vitest run


 RUN  v5.1.2 /sessions/rcw-01gxmsbkdnlp6bddb3rnr333/trabalho/comparador-precos

 ✓ tests/validacao.test.ts (2 tests) 5ms
 ✓ tests/ofertas.test.ts (2 tests) 5ms
 ❯ tests/preco-final.test.ts (1 test | 1 failed) 12ms
   × oferta com menor preço final aparece primeiro 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/preco-final.test.ts > oferta com menor preço final aparece primeiro
AssertionError: expected [ 'Loja Azul', 'Mercado Sol' ] to deeply equal [ 'Mercado Sol', 'Loja Azul' ]

- Expected
+ Received

  [
-   "Mercado Sol",
    "Loja Azul",
+   "Mercado Sol",
  ]

 ❯ tests/preco-final.test.ts:12:17
     10|   const lojas = buscarOfertas(ofertas, "barra").map((oferta) => oferta…
     11|
     12|   expect(lojas).toEqual(["Mercado Sol", "Loja Azul"]);
       |                 ^
     13| });
     14|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 2 passed (3)
      Tests  1 failed | 4 passed (5)
   Start at  16:33:40
   Duration  256ms (transform 43%, import 30%, tests 15%, worker 12%, environment 1%)
```

**Por que falhou:** A busca devolvia as ofertas na ordem do arquivo, sem somar o frete.

## GREEN: o menor código que faz passar

Commit: `677498d feat: green — busca ordena por preço com frete`

```
> comparador-precos@0.1.0 test
> vitest run


 RUN  v5.1.2 /sessions/rcw-01gxmsbkdnlp6bddb3rnr333/trabalho/comparador-precos

 ✓ tests/preco-final.test.ts (1 test) 5ms
 ✓ tests/validacao.test.ts (2 tests) 5ms
 ✓ tests/ofertas.test.ts (2 tests) 6ms

 Test Files  3 passed (3)
      Tests  5 passed (5)
   Start at  16:33:41
   Duration  235ms (transform 53%, import 29%, worker 10%, tests 9%)
```

**O que mudou:** Criei `precoFinal` (preço + frete) e ordenei o resultado por esse valor. Nada além disso foi pedido pelo teste.

## REFACTOR

Não houve. O código já estava curto depois do green.

## Verificação de ordem

Saída de `git log --oneline -- tests/preco-final.test.ts src/ofertas.ts` (o mais antigo fica embaixo):

```
45a3d37 feat: green — busca vazia devolve lista vazia
cf11d3b feat: green — busca ignora acentos
677498d feat: green — busca ordena por preço com frete
511c533 test: red — oferta com menor preço final aparece primeiro (falha, esperado)
c0f8a14 feat: esqueleto do comparador de preços com busca por produto
```
