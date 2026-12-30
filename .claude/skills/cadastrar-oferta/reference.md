# Campos de uma oferta

| Campo | Regra | Certo | Errado |
|---|---|---|---|
| `produto` | Mesmo nome usado nas outras lojas, com acento | `"Barra de porta ajustável"` | `"barra porta"` |
| `loja` | Loja fictícia, com o nome já usado no arquivo | `"Loja Azul"` | nome de loja real |
| `preco` | Número em reais, maior que zero, sem o frete | `89.9` | `"R$ 89,90"` |
| `frete` | Número em reais. Frete grátis é `0` | `0` | `"grátis"` |
| `prazoDias` | Dias inteiros, a partir de 1 | `5` | `"5 dias"` |

## Por que o nome do produto precisa ser igual

A busca junta as ofertas pelo nome. Se uma loja usar "Fone Bluetooth" e outra usar "Fone de ouvido Bluetooth", o mesmo produto pode ficar fora da comparação. Antes de criar um nome novo, procure um parecido no arquivo.

## Como converter o que a pessoa escreveu

- "R$ 1.299,90" vira `1299.9`
- "frete grátis" vira `0`
- "chega em uma semana" vira `7`
- "chega em 3 a 5 dias" vira `5` (use sempre o prazo maior)

## Exemplo

Pedido: "a Casa Boa vende o fone de ouvido bluetooth por 119,90, frete de 10 reais, chega em 3 dias"

```json
{ "produto": "Fone de ouvido Bluetooth", "loja": "Casa Boa", "preco": 119.9, "frete": 10, "prazoDias": 3 }
```
