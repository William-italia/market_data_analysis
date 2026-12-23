<div align="center">

# 🛒 Market Data Analysis

**Um supermercado inteiro, do bip no caixa até o dashboard.**

![NestJS](https://img.shields.io/badge/NestJS-12-E0234E?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-modelagem-4169E1?logo=postgresql&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-API%20local-003B57?logo=sqlite&logoColor=white)
![Status](https://img.shields.io/badge/status-em%20constru%C3%A7%C3%A3o-yellow)

[Ideia](#-a-ideia) · [Status](#-onde-estamos) · [Como rodar](#-rodando-a-api) · [Endpoints](#-endpoints) · [Banco de dados](#%EF%B8%8F-banco-de-dados)

</div>

---

## 💡 A ideia

O **Market** simula a operação de uma rede de atacado e varejo (lojas, funcionários, caixas, vendas, estoque e pagamentos) para construir, em cima dela, um pipeline de dados completo com dados sintéticos realistas.

É um projeto de estudo de **Database Engineering, Data Engineering, ETL, Business Intelligence e Data Analytics**.

```mermaid
flowchart LR
    A["🐍 Simulador<br/>(Python)"] --> B["🌐 API<br/>(NestJS)"]
    B --> C[("🗄️ Banco<br/>operacional")]
    C --> D["⚙️ ETL<br/>limpeza e validação"]
    D --> E[("📦 Banco<br/>analítico")]
    E --> F["📊 Power BI, Excel<br/>e aplicação web"]
```

O banco analítico fica separado do operacional para que as consultas pesadas não atrapalhem a operação do mercado.

> O diagrama mostra o destino do projeto. Veja abaixo o que já existe.

## 🚦 Onde estamos

| Etapa | Situação |
|---|---|
| Modelagem do banco em PostgreSQL | 🟡 Em andamento, com 18 tabelas |
| API: lojas (`stores`) | 🟢 CRUD funcionando |
| API: funcionários (`employees`) | 🟢 CRUD funcionando |
| API: caixas (`cash-registers`) | 🟡 Só a estrutura inicial |
| Simulador de dados em Python | ⚪ Planejado |
| ETL e banco analítico | ⚪ Planejado |
| Dashboards | ⚪ Planejado |

## 🚀 Rodando a API

**Pré-requisitos:** Node.js 22.13 ou superior e npm.

```bash
git clone https://github.com/William-italia/market_data_analysis.git
cd market_data_analysis/market-api
npm install
npm run start:dev
```

Depois é só abrir o Swagger em **http://localhost:3000/api**.

Não precisa instalar nem configurar banco: a API usa **SQLite** e cria o arquivo `market.db` na primeira execução.

Para usar outra porta, defina a variável de ambiente `PORT`.

## 🔌 Endpoints

| Método | Rota | O que faz |
|---|---|---|
| `POST` | `/stores` | Cadastra uma loja |
| `GET` | `/stores` | Lista as lojas |
| `GET` | `/stores/:id` | Busca uma loja |
| `PATCH` | `/stores/:id` | Atualiza uma loja |
| `DELETE` | `/stores/:id` | Remove uma loja (`204`) |
| `POST` | `/employees` | Cadastra um funcionário |
| `GET` | `/employees` | Lista os funcionários |
| `GET` | `/employees/:id` | Busca um funcionário |
| `PATCH` | `/employees/:id` | Atualiza um funcionário |
| `DELETE` | `/employees/:id` | Remove um funcionário (`204`) |
| `GET` | `/cash-registers` | Provisório: devolve uma lista vazia |

Para criar sua primeira loja:

```bash
curl -X POST http://localhost:3000/stores \
  -H "Content-Type: application/json" \
  -d '{"storeName":"Loja Centro","cnpj":"11222333000181","city":"São Paulo","state":"SP","openingDate":"2026-01-15"}'
```

A API valida tudo o que recebe:

- campos desconhecidos ou inválidos são recusados com `400`;
- registro inexistente retorna `404`;
- CNPJ repetido retorna `409`.

Há também requisições prontas em [`market-api/rest/`](market-api/rest), para usar com a extensão REST Client do VS Code ou com o cliente HTTP da sua IDE.

## 🧱 Arquitetura da API

Cada módulo segue o mesmo caminho:

```mermaid
flowchart LR
    R["Requisição"] --> P["ValidationPipe<br/>+ DTO"] --> C["Controller"] --> S["Service<br/>regras de negócio"] --> Re["Repository<br/>contrato"] --> T["TypeORM"] --> DB[("SQLite")]
```

O service depende de um **contrato** de repositório, e não do TypeORM diretamente. Assim, a forma de acesso aos dados pode mudar sem mexer nas regras de negócio.

## 🗄️ Banco de dados

A modelagem completa, em PostgreSQL, cobre a operação do mercado de ponta a ponta. Estas são as principais relações:

```mermaid
erDiagram
    stores ||--o{ cash_register : possui
    stores ||--o{ store_products : vende
    employees ||--o{ cashiers : "atua como"
    cash_register ||--o{ cash_register_sessions : abre
    cashiers ||--o{ cash_register_sessions : opera
    cash_register_sessions ||--o{ sales : registra
    cash_register_sessions ||--o| cash_register_closings : fecha
    products_categories ||--o{ products : agrupa
    products ||--o{ store_products : "ofertado em"
    store_products ||--o| inventory : estoca
    store_products ||--o{ sale_items : "aparece em"
    sales ||--o{ sale_items : contem
    sales ||--o{ sale_payments : "paga com"
    payments ||--o{ sale_payments : classifica
    sale_payments ||--o{ sale_payments_events : historico
    sales ||--o{ sale_returns : devolve
    sale_returns ||--o{ sale_return_items : detalha
    sale_items ||--o{ sale_return_items : origina
    sale_returns ||--o{ refunds : reembolsa
```

- 📜 Script de criação: [`database/market.sql`](database/market.sql)
- 📖 Explicação de cada tabela: [`docs/database-design.md`](docs/database-design.md)

Para criar o banco no PostgreSQL:

```bash
psql -U postgres -f database/market.sql
```

> ⚠️ O script **apaga e recria** o banco `market`.

**Próximos passos da modelagem:** fornecedores e compras, movimentações de estoque, lotes e validade, promoções e movimentações de caixa.

## 📁 Estrutura do repositório

```
market_data_analysis/
├── database/      # Scripts SQL
├── docs/          # Documentação e diagramas
└── market-api/    # API em NestJS
    ├── rest/      # Requisições de exemplo
    └── src/       # stores, employees e cash-registers
```
