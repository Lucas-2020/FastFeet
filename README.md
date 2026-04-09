# 🚚 FastFeet API — Backend

API backend para **gestão de entregas**, com foco em **transportadores**, **destinatários**, **encomendas**, **anexos de comprovação** e **notificações internas disparadas por eventos de domínio**.

> Projeto pensado para portfólio, demonstrando arquitetura robusta, regras de negócio desacopladas, testes e boas práticas com NestJS + TypeScript.

-------------------------------------------//-------------------------------------------

## ✅ Funcionalidades

• Cadastro de **transportadores** com distinção de perfil (**ADMIN** e **DELIVERYPERSON**)<br>
• Autenticação com **JWT (RS256)**<br>
• CRUD de **transportadores**<br>
• CRUD de **destinatários (receivers)**<br>
• CRUD de **encomendas (orders)**<br>
• Listagem paginada de **transportadores**, **destinatários** e **encomendas**<br>
• Listagem de encomendas por **transportador**<br>
• Fluxo de entrega com mudança de status:<br>
&nbsp;&nbsp;&nbsp;&nbsp;• retirada da encomenda<br>
&nbsp;&nbsp;&nbsp;&nbsp;• entrega da encomenda<br>
&nbsp;&nbsp;&nbsp;&nbsp;• devolução da encomenda<br>
• Upload de **anexos/imagens** para comprovação de entrega<br>
• Persistência de **notificações** a partir de **eventos de domínio** quando uma encomenda é retirada, entregue ou devolvida

-------------------------------------------//-------------------------------------------

## 🧠 Tecnologias e Metodologias

**Core**

• **Node.js**<br>
• **NestJS**<br>
• **TypeScript**<br>
• **Prisma ORM** + **PostgreSQL**<br>
• **Docker** (PostgreSQL via `docker-compose`)<br>
• **AWS S3** para upload de anexos<br>
• **JWT RS256** para autenticação<br>
• **Zod** para validação de payloads e ambiente<br>
• **bcryptjs** para hash de senha

**Arquitetura / Boas práticas**

• **DDD (Domain-Driven Design)** com separação clara entre `core`, `domain` e `infra`<br>
• **Linguagem ubíqua** aplicada no domínio (`transporter`, `receiver`, `order`, `notification`)<br>
• **Clean Architecture** com entidades e casos de uso isolados da infraestrutura<br>
• **SOLID**<br>
• **Design Patterns**<br>
• **Repository Pattern** (contratos na camada de aplicação + implementações Prisma/InMemory)<br>
• **Presenter Pattern** para saída HTTP<br>
• **Domain Events / Event Handler** para desacoplar reações do domínio<br>
• **Dependency Injection** com módulos do NestJS

**Testes**

• **Vitest**<br>
• **Supertest** nos testes E2E<br>
• Testes **unitários** com repositórios **in-memory** e doubles/fakes<br>
• Testes **E2E** com banco real e reset automático via Prisma

**CI**

• Projeto preparado para **integração contínua**, com execução automatizada das suítes de testes

-------------------------------------------//-------------------------------------------

## 🗂️ Estrutura (alto nível)

• `src/core` → base compartilhada da aplicação (Either, entidades, eventos, tipos, erros)<br>
• `src/domain/transport` → domínio principal de transportes/logística<br>
• `src/domain/notification` → domínio de notificações<br>
• `src/infra/auth` → estratégia JWT, guard e decorator do usuário autenticado<br>
• `src/infra/http` → controllers, presenters e pipe de validação<br>
• `src/infra/database/prisma` → PrismaService, mappers e repositórios Prisma<br>
• `src/infra/storage` → integração com S3<br>
• `src/infra/events` → registro dos subscribers dos eventos de domínio<br>
• `prisma/` → schema e migrations<br>
• `test/unit` → testes unitários<br>
• `test/e2e` → testes end-to-end<br>
• `test/factories` → factories auxiliares para os testes

-------------------------------------------//-------------------------------------------

## 🔧 Requisitos

• **Node.js** (recomendado: versão >= 22)<br>
• **Yarn**<br>
• **Docker** + **Docker Compose**<br>
• Conta AWS com bucket S3 configurado **caso queira rodar a suíte E2E completa**, incluindo upload de anexos

-------------------------------------------//-------------------------------------------

## ⚙️ Variáveis de Ambiente

### 1) Ambiente de desenvolvimento

Crie um `.env` na raiz do projeto 👇

`cp .env.example .env`

> Caso você não tenha um `.env.example`, basta criar manualmente um `.env` com a estrutura abaixo.

Conteúdo exemplo:

NODE_ENV=development<br>
PORT=3333<br>
DATABASE_URL="postgresql://docker:docker@localhost:5433/fastfeet?schema=public"<br>
JWT_PRIVATE_KEY="SUA_CHAVE_PRIVADA_EM_BASE64"<br>
JWT_PUBLIC_KEY="SUA_CHAVE_PUBLICA_EM_BASE64"<br>
AWS_ACCESS_KEY_ID="SEU_ACCESS_KEY"<br>
AWS_SECRET_ACCESS_KEY="SEU_SECRET_KEY"<br>
AWS_REGION="us-east-1"<br>
AWS_S3_BUCKET="seu-bucket"<br>
REDIS_HOST="127.0.0.1"<br>
REDIS_PORT=6379<br>
REDIS_DB=0

### 2) Ambiente de testes (E2E)

O projeto já possui `.env.test.example` na raiz.

Crie um `.env.test` copiando do exemplo 👇

`cp .env.test.example .env.test`

Conteúdo base do `.env.test`:

NODE_ENV=test<br>
DATABASE_URL="postgresql://docker:docker@localhost:5433/fastfeet_test?schema=public"

### ⚠️ Observação importante sobre os E2E

Apesar do `.env.test.example` conter apenas `NODE_ENV` e `DATABASE_URL`, a aplicação também valida variáveis de **JWT** e **AWS**.

Então, para rodar os E2E sem erro de ambiente, você precisa garantir **uma destas abordagens**:

**Opção 1 (mais prática)**<br>
Manter um `.env` válido com as variáveis compartilhadas (`JWT_*`, `AWS_*`, etc.) e deixar o `.env.test` apenas com `NODE_ENV=test` + `DATABASE_URL` de teste.

**Opção 2**<br>
Duplicar no `.env.test` todas as variáveis exigidas pela aplicação.

### ⚠️ Observação importante sobre upload no E2E

A rota `/attachment` usa a implementação real de upload com **AWS S3**.  
Isso significa que, para a suíte E2E completa passar, você precisa de:

• credenciais AWS válidas<br>
• bucket S3 válido<br>
• permissão de escrita no bucket

-------------------------------------------//-------------------------------------------

## 🐘 Subindo o PostgreSQL com Docker

O projeto já possui `docker-compose.yml` configurado para subir o Postgres na porta **5433**.

Subir o banco 👇

`docker compose up -d`

Parar o banco 👇

`docker compose stop`

Ver containers 👇

`docker ps`

Instalar dependências 👇

`yarn install`

-------------------------------------------//-------------------------------------------

## 🧪 Preparando o banco de TESTE (E2E)

O `docker-compose` sobe automaticamente apenas o banco principal `fastfeet`.  
Para os testes E2E, crie também o banco `fastfeet_test`.

Como o container já possui nome fixo `fastfeet-pg`, execute 👇

`docker exec -it fastfeet-pg psql -U docker -d fastfeet -c "CREATE DATABASE fastfeet_test;"`

-------------------------------------------//-------------------------------------------

## 🧱 Prisma (migrations / studio)

O Prisma usa `prisma/schema.prisma` e as migrations estão em `prisma/migrations`.

Gerar o client 👇

`yarn prisma generate`

Rodar migrations no banco de desenvolvimento 👇

`yarn prisma migrate dev`

Abrir Prisma Studio 👇

`yarn prisma studio`

> O projeto usa **Prisma 7** com **adapter PG**, conectando ao PostgreSQL por meio de `Pool` do pacote `pg`.

-------------------------------------------//-------------------------------------------

## ▶️ Rodando a API

Desenvolvimento (watch) 👇

`yarn dev`

Build de produção 👇

`yarn build`

Rodar em produção 👇

`yarn start:prod`

Servidor padrão: **http://localhost:3333**

-------------------------------------------//-------------------------------------------

## 🧪 Testes (scripts do package.json)

Scripts disponíveis no projeto:

• `yarn test` → roda os testes unitários<br>
• `yarn test:watch` → roda os UNIT em watch mode<br>
• `yarn test:cov` → gera cobertura de testes<br>
• `yarn test:debug` → roda os testes em modo debug<br>
• `yarn test:e2e` → roda somente os testes E2E com config dedicada<br>
• `yarn test:e2e:watch` → roda os E2E em watch mode

### ✅ Testes unitários

Os testes unitários ficam em `test/unit` e usam:

• repositórios **in-memory**<br>
• fakes para criptografia e storage<br>
• isolamento das regras de negócio da infraestrutura

Para rodar a os UNIT 👇

`yarn test`

### ✅ Testes E2E

Os testes E2E ficam em `test/e2e` e usam:

• aplicação Nest inicializada de ponta a ponta<br>
• banco PostgreSQL real<br>
• `globalSetup` para reset do banco antes da execução<br>
• `Supertest` para chamar as rotas HTTP

Para rodar os E2E 👇

`yarn test:e2e`

### 🔁 O que acontece no setup E2E?

Antes da suíte E2E iniciar, o projeto executa:

`yarn prisma migrate reset --force`

Ou seja:

• carrega o `.env.test`<br>
• usa o `DATABASE_URL` de teste<br>
• reseta o banco de teste<br>
• reaplica a estrutura do Prisma antes da execução

-------------------------------------------//-------------------------------------------

## 🔐 Autenticação

A autenticação usa **JWT com RS256**.

Pontos importantes:

• a aplicação registra `JwtModule` globalmente<br>
• a estratégia JWT protege as rotas por padrão<br>
• apenas endpoints marcados com `@Public()` ficam livres de autenticação<br>
• o endpoint de autenticação retorna `access_token`

Rotas públicas:

• `POST /transporter`<br>
• `POST /authenticate`

As demais rotas exigem `Authorization: Bearer <token>`

-------------------------------------------//-------------------------------------------

## 🛣️ Endpoints (resumo)

### Transporters

• `POST /transporter` → cadastrar transportador<br>
• `POST /authenticate` → autenticar usuário<br>
• `GET /transporter?page=1` → listar transportadores<br>
• `PUT /transporter/:id` → editar transportador<br>
• `PATCH /transporter/:id` → editar senha do transportador<br>
• `DELETE /transporter/:id` → remover transportador

### Receivers

• `POST /receiver` → cadastrar destinatário<br>
• `GET /receiver?page=1` → listar destinatários<br>
• `PUT /receiver/:id` → editar destinatário<br>
• `DELETE /receiver/:id` → remover destinatário

### Orders

• `POST /order/:receiverId` → criar encomenda vinculada a um destinatário<br>
• `GET /order?page=1` → listar encomendas<br>
• `GET /order/:transporterId?page=1` → listar encomendas por transportador<br>
• `PUT /order/:id` → editar encomenda<br>
• `DELETE /order/:id` → remover encomenda<br>
• `PATCH /withdraw/:orderId/transporter/:transporterId` → marcar retirada da encomenda<br>
• `PATCH /delivery/:orderId/transporter/:transporterId` → marcar entrega da encomenda + anexos<br>
• `PATCH /return/:orderId/transporter/:transporterId` → marcar devolução da encomenda

### Attachments

• `POST /attachment` → upload de arquivo de imagem

-------------------------------------------//-------------------------------------------

## 🧾 Exemplos de payloads (rápido)

### Cadastrar transportador — `POST /transporter`

{<br>
&nbsp;&nbsp;"name": "John Doe",<br>
&nbsp;&nbsp;"cpf": "000.000.000-00",<br>
&nbsp;&nbsp;"password": "123456",<br>
&nbsp;&nbsp;"admin": true<br>
}

### Autenticar — `POST /authenticate`

{<br>
&nbsp;&nbsp;"cpf": "000.000.000-00",<br>
&nbsp;&nbsp;"password": "123456"<br>
}

### Criar receiver — `POST /receiver`

{<br>
&nbsp;&nbsp;"name": "Maria Silva",<br>
&nbsp;&nbsp;"phone": "24999999999",<br>
&nbsp;&nbsp;"cep": "27200000",<br>
&nbsp;&nbsp;"address": "Rua Exemplo",<br>
&nbsp;&nbsp;"number": "123",<br>
&nbsp;&nbsp;"neighborhood": "Centro",<br>
&nbsp;&nbsp;"city": "Volta Redonda",<br>
&nbsp;&nbsp;"state": "RJ"<br>
}

### Criar order — `POST /order/:receiverId`

{<br>
&nbsp;&nbsp;"product": "Notebook Dell"<br>
}

### Marcar entrega — `PATCH /delivery/:orderId/transporter/:transporterId`

{<br>
&nbsp;&nbsp;"attachments": ["uuid-do-anexo-1", "uuid-do-anexo-2"]<br>
}

-------------------------------------------//-------------------------------------------

## 🔔 Notificações por eventos de domínio

O projeto possui um fluxo de notificações desacoplado através de **Domain Events**.

Quando uma encomenda muda de status, eventos são disparados no domínio:

• `OrderWithdrawnEvent`<br>
• `OrderDeliveredEvent`<br>
• `OrderReturnedEvent`

Esses eventos são consumidos por subscribers dedicados, que executam o caso de uso de envio de notificação e persistem o registro para o destinatário.

Isso ajuda a manter:

• regra de negócio centralizada no domínio<br>
• baixo acoplamento entre a operação principal e os efeitos colaterais<br>
• melhor testabilidade e evolução futura do projeto

-------------------------------------------//-------------------------------------------

## 🧱 Por que esse projeto é “portfolio-ready”?

• Arquitetura limpa e organizada em camadas bem definidas<br>
• Regras de negócio desacopladas da infraestrutura<br>
• Aplicação prática de DDD, Clean Architecture, SOLID e Design Patterns<br>
• Testes unitários e E2E cobrindo fluxos importantes<br>
• Autenticação robusta com JWT RS256<br>
• Upload de anexos com S3<br>
• Persistência e reação a eventos de domínio<br>
• Banco e ambiente de execução simplificados com Docker + Prisma<br>
• Projeto com foco claro em qualidade técnica e escalabilidade

-------------------------------------------//-------------------------------------------

## 📄 Licença

Projeto para fins de portfólio.