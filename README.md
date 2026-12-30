# Comparador de preços

Quem compra pela internet costuma abrir várias lojas para descobrir onde o produto está mais barato. Isso toma tempo, e às vezes o preço menor engana, porque o frete é caro ou a entrega demora. Este projeto junta as ofertas do mesmo produto em um só lugar, para a pessoa comparar de uma vez. Assim ela gasta menos tempo procurando e decide com mais segurança onde comprar.

As lojas e os preços deste projeto são inventados, só para demonstração.

## Como usar

Precisa do Node 22 ou mais novo.

```bash
npm install
npm start -- "barra de porta"
npm test
```

## Como o projeto se protege de erro

Nenhuma mudança entra na versão principal sem passar por checagens automáticas. Elas conferem se o código segue o padrão combinado, se ele monta sem erro e se tudo o que já funcionava continua funcionando. Se uma checagem falhar, o GitHub trava a entrada da mudança até alguém corrigir. Isso é diferente de confiar que a pessoa, ou a IA, vai lembrar de testar: a trava funciona mesmo quando todo mundo esquece.

Os detalhes estão em [`docs/`](docs/): os cenários, os registros de teste e o teste fraco que encontramos.
