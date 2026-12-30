# Teste que não prova nada

Quebrei o código de propósito em 8 pontos, um por vez, e rodei os testes. Em 2 deles os testes continuaram verdes.

## 1. Busca só com espaços

O teste "busca vazia não mostra nenhuma oferta" parecia garantir que a busca ignora espaços sobrando:

```ts
expect(buscarOfertas(ofertas, "   ")).toEqual([]);
```

**Como quebrei:** troquei `simplificar(termo.trim())` por `simplificar(termo)` em `src/ofertas.ts`.

**Resultado antes (código quebrado, testes verdes).** Esta saída é da segunda quebra que passou, a do item 2. O resultado foi o mesmo nas duas: 7 testes verdes.

```
> comparador-precos@0.1.0 test
> vitest run


 RUN  v5.1.2 /sessions/rcw-01gxmsbkdnlp6bddb3rnr333/trabalho/comparador-precos

 ✓ tests/busca-sem-acento.test.ts (1 test) 5ms
 ✓ tests/ofertas.test.ts (2 tests) 6ms
 ✓ tests/validacao.test.ts (2 tests) 6ms
 ✓ tests/preco-final.test.ts (1 test) 5ms
 ✓ tests/busca-vazia.test.ts (1 test) 5ms

 Test Files  5 passed (5)
      Tests  7 passed (7)
   Start at  16:34:03
   Duration  410ms (transform 41%, import 34%, worker 12%, tests 12%)
```

**Por que não provava:** nenhum produto tem três espaços seguidos no nome, então a lista vinha vazia com ou sem o `trim`. É o padrão "cobertura alta sem valor": a linha rodava, mas o resultado não dependia dela.

**Correção:** novo teste que busca `"  caneca  "` e espera encontrar a caneca.

**Resultado depois (mesmo código quebrado, agora vermelho):**

```
⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/busca-vazia.test.ts > busca ignora espaços sobrando no começo e no fim
AssertionError: expected [] to deeply equal [ { produto: 'Caneca', …(4) } ]

- Expected
+ Received

- [
-   {
-     "frete": 5,
-     "loja": "Casa Boa",
-     "prazoDias": 3,
-     "preco": 20,
-     "produto": "Caneca",
-   },
- ]
+ []

 ❯ tests/busca-vazia.test.ts:18:48
     16|   ];
     17|
     18|   expect(buscarOfertas(ofertas, "  caneca  ")).toEqual(ofertas);
       |                                                ^
     19| });
     20|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 4 passed (5)
      Tests  1 failed | 8 passed (9)
   Start at  16:34:45
   Duration  446ms (transform 57%, import 22%, tests 11%, worker 9%)
```

## 2. Prazo mínimo de 1 dia

Trocar `prazoDias < 1` por `prazoDias < 2` também passava, porque nenhum teste usava o valor do limite. Adicionei o teste "prazo de 1 dia é aceito".
