# Market Data Analysis

O **Market Data Analysis** é um projeto de engenharia e análise de dados que tem como objetivo simular a operação de um mercado atacadista/varejista por meio de um banco de dados relacional alimentado com dados sintéticos realistas.

O projeto começa com a construção de um banco de dados operacional, responsável por representar os principais processos de um mercado, incluindo funcionários, caixas, vendas, produtos, estoque, fornecedores, compras, pagamentos e movimentações financeiras.

A partir desse ambiente, será desenvolvido um fluxo de processamento e análise de dados, dividido nas seguintes etapas:

1. **Modelagem e simulação de dados:** desenvolvimento de uma estrutura relacional em PostgreSQL e criação de um simulador em Python para gerar grandes volumes de dados sintéticos, reproduzindo operações e cenários próximos aos de um mercado real.

2. **Extração e processamento (ETL):** implementação de processos para extrair dados relevantes do banco operacional, realizar limpeza, tratamento, validação e transformação das informações.

3. **Banco de dados analítico:** criação de uma estrutura independente do banco operacional, destinada ao armazenamento de dados tratados e organizados para consultas analíticas, reduzindo o impacto das análises sobre o desempenho do sistema transacional.

4. **APIs e integração:** desenvolvimento de serviços em Python para processamento e atualização dos dados, além de uma API responsável por disponibilizar as informações consolidadas para aplicações externas.

5. **Análise e visualização:** utilização de ferramentas como Power BI, Excel e uma aplicação web própria para explorar indicadores, identificar padrões, acompanhar resultados financeiros e apresentar informações relevantes para a tomada de decisões.

O objetivo final é construir um ecossistema completo de dados, desde a geração e armazenamento das informações até seu processamento, análise e visualização, aplicando conceitos de **Database Engineering, Data Engineering, ETL, Business Intelligence e Data Analytics**.

## Status do projeto

| Etapa | Situação |
|---|---|
| Modelagem do banco (PostgreSQL) | Em andamento |
| API NestJS (`market-api`) | Em andamento — módulos `employees` e `stores` criados |
| Simulador de dados (Python) | Planejado |
| ETL e banco analítico | Planejado |
| Dashboards (Power BI, Excel, web) | Planejado |

## Tecnologias

- **Banco de dados:** PostgreSQL
- **API:** NestJS + TypeScript (testes com Vitest, lint com Oxlint)
- **Simulação e ETL:** Python (planejado)
- **Visualização:** Power BI, Excel e aplicação web (planejado)

## Estrutura do repositório

```
market/
├── database/       # Scripts SQL (market.sql, employees.sql)
├── docs/           # Documentação (database-design.md) e diagramas
├── market-api/     # API em NestJS (módulos employees e stores)
└── CLAUDE.md       # Instruções do projeto
```

## Como executar a API

Pré-requisitos: Node.js e npm.

```bash
cd market-api
npm install
npm run start:dev   # modo desenvolvimento com watch
```

Outros comandos úteis: `npm run build`, `npm run lint`, `npm test` e `npm run test:e2e`.

## Documentação

A modelagem completa do banco (tabelas, relacionamentos e responsabilidades) está em [`docs/database-design.md`](docs/database-design.md).
