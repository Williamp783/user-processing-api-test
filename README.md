# User Data Processing API

## Sobre o projeto

Este projeto foi feito para receber um arquivo `.json` com usuarios ficticios, processar os dados e salvar no banco.

Depois disso, a API permite buscar um usuario pelo ID.

Os campos obrigatorios armazenados sao:

- `id`
- `first_name`
- `last_name`
- `email`

## Tecnologias usadas

- Node.js
- Express
- Multer
- SQLite3
- Nodemon
- Docker

## Como o projeto foi organizado

Eu separei o projeto em camadas para ficar mais facil de entender e manter:

- `routers`: define as rotas
- `controllers`: recebe a requisicao e monta a resposta
- `services`: faz o processamento do arquivo e consulta no banco
- `banco`: faz a conexao com o SQLite e cria a tabela

## Pre-requisitos

Para rodar localmente:

- Node.js 20 ou superior
- npm

Para rodar com Docker:

- Docker Desktop

## Instalacao

No terminal:

```bash
cd api
npm install
```

## Como executar localmente

Modo desenvolvimento:

```bash
cd api
npm run dev
```

Modo normal:

```bash
cd api
npm start
```

A aplicacao sobe em:

```txt
http://localhost:3000
```

## Como executar com Docker

```bash
cd api
docker compose up --build
```

Para parar:

```bash
docker compose down
```

Com Docker a API tambem fica disponivel em:

```txt
http://localhost:3000
```

Os endpoints usados com Docker sao os mesmos do modo local.

## Banco de dados

Foi usado SQLite porque para esse teste ele resolve bem e e simples de rodar.

- o banco e criado automaticamente
- a tabela `usuarios` tambem e criada automaticamente
- o arquivo do banco fica em `api/data.sqlite`

Observacao:

No arquivo `mock-data.json` o identificador vem como `_id`, mas durante a importacao ele e salvo como `id` no banco para seguir o formato pedido no teste.

## Endpoints

### Importar usuarios

- Metodo: `POST`
- URL: `/usuarios/importar`
- Envio: `form-data`
- Campo do arquivo: `arquivo`

Exemplo de resposta:

```json
{
  "mensagem": "Importado com sucesso",
  "total": 32828
}
```

### Buscar usuario por ID

- Metodo: `GET`
- URL: `/usuarios/:id`

Exemplo de resposta:

```json
{
  "user": {
    "id": "5df38f6e695566a48211da8f",
    "first_name": "Blankenship",
    "last_name": "Vincent",
    "email": "blankenshipvincent@rocklogic.com"
  }
}
```

## Como testar

### Importacao com cURL

No PowerShell:

```bash
curl.exe -X POST http://localhost:3000/usuarios/importar -F "arquivo=@../mock-data.json"
```

### Busca por ID com cURL

```bash
curl.exe http://localhost:3000/usuarios/5df38f6e695566a48211da8f
```

## Como testar no Postman

### Importar arquivo

1. Criar uma requisicao `POST`
2. Usar a URL `http://localhost:3000/usuarios/importar`
3. Ir em `Body`
4. Selecionar `form-data`
5. Criar um campo com o nome `arquivo`
6. Trocar o tipo do campo para `File`
7. Selecionar o arquivo `mock-data.json`

### Buscar usuario

1. Criar uma requisicao `GET`
2. Usar a URL `http://localhost:3000/usuarios/5df38f6e695566a48211da8f`

## Validacoes e tratamento de erros

Alguns tratamentos que foram feitos:

- valida se o arquivo foi enviado
- valida se o arquivo e um JSON valido
- valida se o conteudo e uma lista
- ignora registros sem os campos obrigatorios
- trata erros de banco
- retorna `404` quando o usuario nao existe
- remove o arquivo temporario depois da importacao

## Observacoes finais

- O projeto foi feito sem autenticacao, como pedido no teste.
- A ideia foi manter a API simples, organizada e facil de entender.
- A importacao do arquivo e a busca por ID foram testadas localmente com Postman e cURL, e tambem em execucao com Docker.
