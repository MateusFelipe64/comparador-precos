# LOG-RED-GREEN-REFACTOR: Mateus / busca sem acento encontra produto com acento

O teste e o código foram escritos com o Claude, um commit de cada vez. As saídas abaixo são as do terminal, sem edição.

## Cenário

```gherkin
Cenário: busca sem acento encontra produto com acento
  Dado que existe a oferta "Garrafa térmica 1 litro"
  Quando alguém busca "garrafa termica"
  Então a oferta aparece no resultado
```

## RED: o teste que ainda não passa

Commit: `f48b39a test: red — busca sem acento encontra produto com acento (falha, esperado)`

```
> comparador-precos@0.1.0 test
> vitest run


 RUN  v5.1.2 /sessions/rcw-01gxmsbkdnlp6bddb3rnr333/trabalho/comparador-precos

 ✓ tests/ofertas.test.ts (2 tests) 6ms
 ✓ tests/preco-final.test.ts (1 test) 5ms
 ✓ tests/validacao.test.ts (2 tests) 6ms
 ❯ tests/busca-sem-acento.test.ts (1 test | 1 failed) 11ms
   × busca sem acento encontra produto com acento 9ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/busca-sem-acento.test.ts > busca sem acento encontra produto com acento
AssertionError: expected [] to deeply equal [ { …(5) } ]

- Expected
+ Received

- [
-   {
-     "frete": 15,
-     "loja": "Casa Boa",
-     "prazoDias": 6,
-     "preco": 59.9,
-     "produto": "Garrafa térmica 1 litro",
-   },
- ]
+ []

 ❯ tests/busca-sem-acento.test.ts:9:53
      7|   ];
      8|
      9|   expect(buscarOfertas(ofertas, "garrafa termica")).toEqual(ofertas);
       |                                                     ^
     10| });
     11|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 3 passed (4)
      Tests  1 failed | 5 passed (6)
   Start at  16:33:42
   Duration  391ms (transform 35%, import 34%, tests 16%, worker 14%, environment 1%)
```

**Por que falhou:** A comparação só ignorava maiúsculas. "termica" não é igual a "térmica".

## GREEN: o menor código que faz passar

Commit: `cf11d3b feat: green — busca ignora acentos`

```
> comparador-precos@0.1.0 test
> vitest run


 RUN  v5.1.2 /sessions/rcw-01gxmsbkdnlp6bddb3rnr333/trabalho/comparador-precos

 ✓ tests/validacao.test.ts (2 tests) 6ms
 ✓ tests/busca-sem-acento.test.ts (1 test) 7ms
 ✓ tests/ofertas.test.ts (2 tests) 7ms
 ✓ tests/preco-final.test.ts (1 test) 5ms

 Test Files  4 passed (4)
      Tests  6 passed (6)
   Start at  16:33:43
   Duration  384ms (transform 52%, import 28%, tests 10%, worker 9%, environment 1%)
```

**O que mudou:** A função `simplificar` tira os acentos do que a pessoa digitou e do nome do produto antes de comparar.

## REFACTOR

Não houve. O código já estava curto depois do green.

## Verificação de ordem

Saída de `git log --oneline -- tests/busca-sem-acento.test.ts src/ofertas.ts` (o mais antigo fica embaixo):

```
45a3d37 feat: green — busca vazia devolve lista vazia
cf11d3b feat: green — busca ignora acentos
f48b39a test: red — busca sem acento encontra produto com acento (falha, esperado)
677498d feat: green — busca ordena por preço com frete
c0f8a14 feat: esqueleto do comparador de preços com busca por produto
```
