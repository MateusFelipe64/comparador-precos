# Cenários do comparador

```gherkin
Cenário: oferta com menor preço final aparece primeiro
  Dado que a Loja Azul vende a barra por 89,90 com frete de 25,00
  E o Mercado Sol vende a mesma barra por 99,90 com frete grátis
  Quando alguém busca "barra"
  Então o Mercado Sol aparece antes da Loja Azul

Cenário: busca sem acento encontra produto com acento
  Dado que existe a oferta "Garrafa térmica 1 litro"
  Quando alguém busca "garrafa termica"
  Então a oferta aparece no resultado

Cenário: busca vazia não mostra nenhuma oferta
  Dado que existem ofertas cadastradas
  Quando alguém busca um texto vazio ou só com espaços
  Então nenhuma oferta aparece no resultado
```
