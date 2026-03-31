# CRUD de Vendas

Este projeto é um sistema simples de cadastro de vendas desenvolvido com HTML, CSS e JavaScript puro. A ideia principal foi praticar conceitos fundamentais de programação, como manipulação do DOM, estrutura de dados e lógica de aplicação.

## Sobre o projeto

O sistema permite realizar operações básicas de um CRUD (Create, Read, Update e Delete), simulando o funcionamento de um pequeno cadastro de vendas.

O usuário pode inserir informações como:
- Produto
- Quantidade
- Preço

A partir disso, os dados são armazenados em memória e exibidos dinamicamente na tela.

## Funcionalidades

- Cadastro de novas vendas
- Listagem automática das vendas cadastradas
- Edição de vendas existentes
- Exclusão de registros
- Atualização da interface em tempo real

## Como funciona

Os dados inseridos pelo usuário são capturados através de inputs no HTML e manipulados com JavaScript. Cada venda é representada como um objeto e armazenada dentro de um array, que funciona como um banco de dados em memória.

A interface é atualizada dinamicamente utilizando manipulação do DOM, garantindo que qualquer alteração (criação, edição ou exclusão) seja refletida imediatamente na tela.

Um ponto importante do funcionamento é o processo de edição: ao clicar em "Editar", o sistema não cria novos campos na tela. Em vez disso, ele reutiliza o mesmo formulário utilizado para o cadastro, preenchendo automaticamente os campos com os dados da venda selecionada. Após a alteração, ao salvar, o registro original é atualizado, evitando a criação de duplicidades.

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript

## Acesso ao projeto

Você pode acessar e testar o sistema pelo link abaixo:

https://insta092.github.io/crud-vendas/

## Objetivo

Este projeto foi desenvolvido com foco em aprendizado e prática dos conceitos básicos de desenvolvimento web, sendo um passo importante na construção de aplicações mais completas no futuro.****
