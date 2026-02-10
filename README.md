# Prática React 02 - Consumo de APIs e Roteamento

**Aluno:** Edilson Gonçalves Alves
**Disciplina:** Programação Web II - ADS 2025.2

## 📝 Descrição

Este projeto é a evolução da "Prática 01", expandindo a aplicação de anúncios de veículos para incluir funcionalidades dinâmicas e navegação.

O foco desta etapa foi implementar:
* **Roteamento (SPA):** Navegação fluida entre páginas (Home, Cadastro e Detalhes) usando `react-router-dom`.
* **Consumo de API:** Integração com uma Fake API (JSON Server) para buscar (GET) e enviar (POST) dados.

## 🚀 Funcionalidades

1.  **Catálogo (Home):** Listagem de veículos vindos da API com layout em grid.
2.  **Cadastro de Anúncio:** Formulário para inserção de novos veículos no banco de dados.
3.  **Detalhes do Veículo:** Página dinâmica que exibe informações completas de um carro específico baseada no ID da URL.

## 📦 Instalação e Execução

Este projeto depende de uma API simulada. Siga os passos abaixo em **dois terminais diferentes**:

### 1. Preparação
Clone o repositório e instale as dependências:
```bash

# Se certifique de estar na branch correta
git checkout pratica-react-02

# Instale as dependências
npm install
2. Rodar a API (Terminal 1)
É necessário rodar o JSON Server para simular o backend:

Bash
npx json-server --watch db.json --port 3000

3. Rodar a Aplicação (Terminal 2)
Inicie o servidor de desenvolvimento do React:

Bash
npm run dev

