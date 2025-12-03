## Geral

Este projeto consiste em um catálogo de espécies, composto por Backend e Frontend.
Para facilitar os testes locais, o banco de dados é simulado em memória.

A interface foi desenvolvida com foco em Desktop First, priorizando a experiência em telas maiores, para melhor uso das tabelas.

Desenvolvido por: Rodrigo Brezolin Buquera

---

## Funcionalidades

Backend 
 - Endpoints:
 - GET `/catalog` - busca todos os itens com filtros
 - GET `/catalog/:id` - busca o itens pelo ID
 - POST `/catalog` - cria novo item
 - PUT `/catalog/:id` - edita todos os campos do item
 - DELETE `/catalog/:id` - remove o item

Frontend

- Página inicial: tabela com catálogo de espécies, permitindo busca por múltiplos filtros
- Página inicial: modal para criação de item
- Página inicial: botão para excluir item
- Página inicial: redirecionamento para página de edição
- Página de edição: possibilidade de editar todos os campos

---

##  Tecnologias

Backend: 
- Node e Nest.js
Frontend:
- React, MUI, React-Router-Dom, Zod, Axios e AgGrid 

---

##  Vídeo de uso 

https://www.loom.com/share/2e6e57bc36804b8f9c3a2088cde87cc9

---

## Rodando localmente

Pré-requisitos:

- Git instalado
-  Node instalado

Passo a passo:

- Clone o repositório e entre na pasta do projeto:

``
git clone https://github.com/Rodrigo-Brezolin-Buquera/desafio-silva.git
``

``
cd desafio-silva
``

- Rodar o Backend:

``
cd Backend
``

``
npm install
``

``
npm run start:dev
``

- Rodar o Frontend (em outro terminal):

``
cd ../Frontend
``

``
npm install
``

``
npm run dev
``

- Abra a URL exibida pelo frontend - http://localhost:5173.

