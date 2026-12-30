# DECISAO-ESCOPO.md

## O server

- **Projeto:** comparador de preços com lojas fictícias.
- **Que dado ele toca:** só o arquivo `dados/ofertas.json` deste repositório.
- **Escopo em que conecta:** `local`, porque só serve para este projeto e para quem o clonou.

## Tool: `buscar_ofertas`

- **Recebe:** `termo`, o nome do produto ou parte dele.
- **Devolve:** produto, loja, preço com frete e prazo de cada oferta encontrada.
- **Precisa poder:**
  1. Ler `dados/ofertas.json`.
- **Não pode, mesmo que fosse prático:**
  1. Criar, mudar ou apagar oferta.
  2. Abrir outro arquivo ou escolher o caminho do arquivo.
  3. Acessar a internet ou rodar comando.
  4. Devolver de volta o texto que recebeu.
- **Como o código garante:**
  1. O código não tem função de escrita, de rede nem de comando.
  2. O caminho do arquivo é fixo em `ARQUIVO`. A tool só recebe `termo`.
  3. O schema recusa termo vazio, com mais de 60 caracteres ou com símbolos fora de letras, números, espaço e hífen.
  4. A resposta de "não achei" é um texto fixo, sem repetir o termo.

## Texto de terceiros

- **A tool devolve texto escrito por outra pessoa?** Sim: o nome do produto e da loja vêm do arquivo de dados. Hoje só o dono do projeto escreve nele, e toda mudança passa por PR.
- **Se esse texto trouxesse uma ordem escondida:** a tool não teria poder para cumprir, porque só lê. O risco seria o agente obedecer usando outras ferramentas da sessão, como editar arquivos. Por isso ele não deve rodar com "aceitar tudo".
