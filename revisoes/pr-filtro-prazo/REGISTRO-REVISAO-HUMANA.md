# Registro de revisão humana — PR: https://github.com/MateusFelipe64/comparador-precos/pull/5

**Revisor:** Mateus Felipe dos Santos da Hora
**Autor do PR:** Claude Code, a meu pedido
**Início da revisão:** 14:13
**Como registrei:** testei na mão, falei meus achados e usei IA só para organizar o texto.

> ⚠️ **Regra de ordem, não negociável:** preencha este arquivo e faça o
> commit dele **antes** de rodar `revisor-sinais-ia` ou `revisor-seguranca-ia`
> pela primeira vez neste PR. O commit é a prova — `git log` mostra o
> timestamp. Depois de commitado, **não edite mais este arquivo.** Se um
> achado do subagente mudar sua opinião sobre algo que você já registrou
> aqui, isso vira uma linha NOVA em `REGISTRO-COMPARACAO.csv`, não uma
> edição retroativa deste arquivo — é a mesma lógica de
> `LOG-RED-GREEN-REFACTOR` da Semana 8: a prova está na ordem dos commits,
> não na narrativa que você reconstrói depois.

## Como eu li (marque as camadas que você realmente usou, na ordem)

- [ ] Camada 1 — `git diff --stat` (quais arquivos, quanto mudou)
- [x] Camada 2 — rodei lint/teste locais (o que já falha antes de eu ler)
- [ ] Camada 3 — separei arquivo de risco de negócio vs. arquivo trivial
- [x] Camada 4 — li linha a linha só os arquivos que a Camada 3 marcou

## Achados

Para cada achado: onde, o que é, se bloqueia o merge pra você, por quê.

1. **Camada:** 4
   **Onde:** src/cli.ts, linha 12
   **O que:** digitei "cinco" no prazo e o programa disse que não encontrou nenhuma oferta. Isso não é necessariamente verdade, porque o prazo é que estava inválido. Ele deveria avisar que preciso informar um número.
   **Bloqueia?** Sim. **Por quê:** a pessoa pode achar que não existem ofertas.

2. **Camada:** 2
   **Onde:** tests/filtro-prazo.test.ts
   **O que:** os três testes verificam o funcionamento normal, mas não cobrem entrada inválida, como escrever "cinco" ou usar --ate sem número. Testei isso na mão, e deveria ter teste automático.
   **Bloqueia?** Sim. **Por quê:** sem esses testes, o comportamento incorreto pode passar despercebido e voltar a acontecer sem que a suíte de testes identifique.

## O que eu decidi NÃO reportar (e por quê)

Toda revisão que aponta 40 coisas é ruído. Liste aqui o que você viu e
decidiu que não vale a pena mencionar pro autor — isso é o julgamento que
esta semana treina, registre-o também.

- a ordenação das ofertas, porque os testes já verificam.

## Fim da revisão

**Horário do commit:** <preenchido pelo `git log` depois de commitar — não
escreva de memória, copie a saída real>
