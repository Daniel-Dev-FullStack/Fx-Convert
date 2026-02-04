# 💱 FX Convert

FX Convert é uma aplicação web para conversão de moedas em tempo real, desenvolvida com **JavaScript puro (Vanilla JS)** e foco em organização de código, separação de responsabilidades e uso de APIs externas.

O sistema permite converter valores entre diversas moedas, inverter rapidamente origem/destino e salvar um histórico local das conversões realizadas.

---

## 🚀 Funcionalidades

- Conversão de moedas em tempo real
- Suporte a múltiplas moedas internacionais
- Inversão rápida entre moeda de origem e destino
- Histórico de conversões salvo no navegador
- Exclusão individual de conversões do histórico
- Interface responsiva e organizada por seções

---

## 🛠️ Tecnologias utilizadas

- HTML5 semântico
- CSS3
- JavaScript ES6+ (Modules)
- API externa de câmbio (ExchangeRate API)
- LocalStorage para persistência de dados

---

## 🧠 Arquitetura e organização

O projeto foi estruturado com **ES Modules**, separando responsabilidades em arquivos distintos:

- **Regra de negócio**
  - Cálculo de conversão
  - Comunicação com a API
- **Renderização**
  - Atualização de resultados
  - Renderização do histórico
- **Persistência**
  - Registro e remoção de conversões no localStorage
- **Orquestração**
  - `main.js` responsável por eventos e fluxo geral

Essa abordagem facilita a manutenção, leitura do código e futuras refatorações.

---

## 🔌 Uso de API externa

A aplicação consome a **ExchangeRate API** para obter as taxas de câmbio atualizadas em tempo real.

### ⚠️ Observação importante sobre a API Key

Por se tratar de um projeto **frontend puro**, a chave da API está visível no código-fonte.

Essa decisão foi tomada de forma consciente, considerando que:
- O projeto não possui backend
- A API utilizada possui plano gratuito
- O objetivo é educacional e de portfólio

> Em um ambiente de produção real, a API key deveria ser protegida através de um backend intermediário ou variáveis de ambiente no servidor.

---

## 📌 Possíveis melhorias futuras

- Tratamento visual de erros de conexão
- Limite máximo de registros no histórico
- Backend para proteção da API key

---

## 👁️ Visualizar

https://daniel-dev-fullstack.github.io/Fx-Convert/

