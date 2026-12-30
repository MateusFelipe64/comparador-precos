# LOG-RED-GREEN-REFACTOR: Mateus / busca vazia não mostra nenhuma oferta

O teste e o código foram escritos com o Claude, um commit de cada vez. As saídas abaixo são as do terminal, sem edição.

## Cenário

```gherkin
Cenário: busca vazia não mostra nenhuma oferta
  Dado que existem ofertas cadastradas
  Quando alguém busca um texto vazio ou só com espaços
  Então nenhuma oferta aparece no resultado
```

## RED: o teste que ainda não passa

Commit: `b747d13 test: red — busca vazia não mostra nenhuma oferta (falha, esperado)`

```
> comparador-precos@0.1.0 test
> vitest run


 RUN  v5.1.2 /sessions/rcw-01gxmsbkdnlp6bddb3rnr333/trabalho/comparador-precos

 ✓ tests/validacao.test.ts (2 tests) 5ms
 ✓ tests/ofertas.test.ts (2 tests) 6ms
 ✓ tests/preco-final.test.ts (1 test) 5ms
 ✓ tests/busca-sem-acento.test.ts (1 test) 6ms
 ❯ tests/busca-vazia.test.ts (1 test | 1 failed) 13ms
   × busca vazia não mostra nenhuma oferta 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/busca-vazia.test.ts > busca vazia não mostra nenhuma oferta
AssertionError: expected [ { produto: 'Caneca', …(4) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "frete": 5,
+     "loja": "Casa Boa",
+     "prazoDias": 3,
+     "preco": 20,
+     "produto": "Caneca",
+   },
+ ]

 ❯ tests/busca-vazia.test.ts:9:38
      7|   ];
      8|
      9|   expect(buscarOfertas(ofertas, "")).toEqual([]);
       |                                      ^
     10|   expect(buscarOfertas(ofertas, "   ")).toEqual([]);
     11| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 4 passed (5)
      Tests  1 failed | 6 passed (7)
   Start at  16:33:44
   Duration  434ms (transform 35%, import 35%, tests 16%, worker 13%, environment 1%)
```

**Por que falhou:** Todo texto contém o texto vazio, então a busca vazia devolvia tudo.

## GREEN: o menor código que faz passar

Commit: `45a3d37 feat: green — busca vazia devolve lista vazia`

```
> comparador-precos@0.1.0 test
> vitest run


 RUN  v5.1.2 /sessions/rcw-01gxmsbkdnlp6bddb3rnr333/trabalho/comparador-precos

 ✓ tests/busca-vazia.test.ts (1 test) 5ms
 ✓ tests/busca-sem-acento.test.ts (1 test) 5ms
 ✓ tests/ofertas.test.ts (2 tests) 6ms
 ✓ tests/validacao.test.ts (2 tests) 5ms
 ✓ tests/preco-final.test.ts (1 test) 5ms

 Test Files  5 passed (5)
      Tests  7 passed (7)
   Start at  16:33:45
   Duration  423ms (transform 49%, import 30%, worker 11%, tests 10%, environment 1%)
```

**O que mudou:** Se o texto sem espaços for vazio, a função devolve uma lista vazia logo no começo.

## REFACTOR

Não houve. O código já estava curto depois do green.

## Verificação de ordem

Saída de `git log --oneline -- tests/busca-vazia.test.ts src/ofertas.ts` (o mais antigo fica embaixo):

```
45a3d37 feat: green — busca vazia devolve lista vazia
b747d13 test: red — busca vazia não mostra nenhuma oferta (falha, esperado)
cf11d3b feat: green — busca ignora acentos
677498d feat: green — busca ordena por preço com frete
c0f8a14 feat: esqueleto do comparador de preços com busca por produto
```
