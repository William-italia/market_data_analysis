# Market — Documentação do Banco de Dados

## 1. Visão geral

O projeto **Market** consiste em um banco de dados relacional desenvolvido em PostgreSQL, com o objetivo de representar e organizar as principais operações de uma rede de supermercados.

A estrutura atual contempla o cadastro das unidades, funcionários, operadores de caixa, caixas físicos, produtos, categorias, estoque, vendas, formas de pagamento, devoluções e fechamento de caixa.

O banco foi estruturado para permitir que diferentes unidades operem de maneira independente, mantendo seus próprios registros de produtos, preços, estoque, vendas e operações de caixa.

Além de armazenar os dados operacionais, essa estrutura servirá como base para futuras etapas de integração, processamento e análise de dados, possibilitando a geração de indicadores e relatórios gerenciais.

## 2. Estrutura do banco

O banco está organizado em diferentes grupos de entidades, cada um responsável por representar uma parte das operações do supermercado.

| Grupo | Tabelas | Finalidade |
|---|---|---|
| Unidades | `stores` | Cadastro das lojas |
| Funcionários | `employees`, `cashiers` | Cadastro e identificação dos operadores |
| Operações de caixa | `cash_register`, `cash_register_sessions`, `cash_register_closings` | Controle dos caixas e sessões de operação |
| Produtos | `products_categories`, `products`, `store_products` | Cadastro e disponibilização de produtos |
| Estoque | `inventory` | Controle da quantidade atual por unidade |
| Vendas | `sales`, `sale_items` | Registro das vendas e seus produtos |
| Pagamentos | `payments`, `sale_payments`, `sale_payments_events` | Registro das formas de pagamento e alterações de status |
| Devoluções | `sale_returns`, `sale_return_items`, `refunds` | Registro de devoluções e reembolsos |

---

# 3. Unidades — Stores

A tabela **`stores`** armazena as informações cadastrais e de identificação das unidades físicas da empresa.

```sql
CREATE TABLE stores (
    store_no        INT             NOT NULL,
    store_name      VARCHAR(100)    NOT NULL,
    cnpj            CHAR(14)        NOT NULL UNIQUE,
    city            VARCHAR(100)    NOT NULL,
    state           CHAR(2)         NOT NULL,
    address         VARCHAR(200),
    zip_code        CHAR(8),
    opening_date    DATE            NOT NULL,
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
    updated_at      DATE,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(store_no)
);
```

Cada registro representa uma unidade da rede, identificada por um número único (`store_no`).

Essa identificação permite distinguir as diferentes lojas e estabelecer relacionamentos com outras entidades do sistema, como caixas, funcionários, produtos, estoques e vendas.

### Principais responsabilidades

- **Identificação das unidades:** manter um identificador único para cada loja.
- **Informações cadastrais:** armazenar nome, CNPJ e localização.
- **Controle operacional:** indicar se uma unidade está ativa ou inativa.
- **Registro histórico:** armazenar a data de inauguração e informações de criação e atualização do cadastro.
- **Integração:** servir como referência para as operações realizadas em cada unidade.

### Relacionamentos

- Uma loja pode possuir múltiplos caixas físicos (`cash_register`).
- Uma loja pode disponibilizar diversos produtos (`store_products`).
- Uma loja pode possuir seu próprio estoque (`inventory`).
- As vendas são associadas indiretamente às lojas por meio dos caixas e suas sessões.

---

# 4. Funcionários — Employees

A tabela **`employees`** armazena os dados cadastrais dos funcionários da empresa.

Cada funcionário recebe um identificador único (`emp_no`), gerado automaticamente pelo PostgreSQL.

### Principais responsabilidades

- Identificar individualmente os funcionários.
- Armazenar informações pessoais básicas.
- Registrar a data de nascimento e contratação.
- Manter informações de criação e atualização do cadastro.

### Relacionamentos

- Um funcionário pode ser identificado como operador de caixa por meio da tabela `cashiers`.

A separação entre funcionários e operadores permite distinguir o cadastro geral de colaboradores daqueles que possuem autorização para operar os caixas.

---

# 5. Operadores de caixa — Cashiers

A tabela **`cashiers`** identifica os funcionários que desempenham a função de operador de caixa.

Cada registro possui um identificador próprio (`cashier_co`) e uma referência ao funcionário correspondente (`emp_no`).

### Principais responsabilidades

- Identificar os operadores de caixa.
- Relacionar os operadores aos seus cadastros em `employees`.
- Controlar se o operador está ativo ou inativo.

### Relacionamentos

- Cada operador está associado a um funcionário.
- Um operador pode participar de múltiplas sessões de caixa (`cash_register_sessions`).

---

# 6. Caixas físicos — Cash Register

A tabela **`cash_register`** representa os caixas físicos existentes nas unidades da empresa.

Cada caixa possui um identificador (`register_no`) e está vinculado a uma loja por meio de `store_no`.

### Principais responsabilidades

- Identificar os caixas físicos de cada unidade.
- Relacionar os caixas às respectivas lojas.
- Controlar a disponibilidade operacional de cada caixa.

### Relacionamentos

- Uma loja pode possuir vários caixas.
- Um caixa pode possuir múltiplas sessões de operação ao longo do tempo.

---

# 7. Sessões de caixa — Cash Register Sessions

A tabela **`cash_register_sessions`** registra as sessões de operação dos caixas.

Uma sessão representa o período em que determinado operador assume um caixa, desde sua abertura até seu encerramento.

Cada sessão possui um identificador único (`session_no`), além das referências ao caixa e ao operador responsável.

### Principais responsabilidades

- Registrar a abertura de uma sessão.
- Identificar o operador responsável pelo caixa.
- Registrar a data e o horário de abertura.
- Registrar o encerramento da sessão.
- Servir como referência para associar as vendas realizadas durante aquela operação.

### Relacionamentos

- Uma sessão pertence a um caixa físico.
- Uma sessão está associada a um operador.
- Uma sessão pode registrar múltiplas vendas (`sales`).
- Uma sessão pode possuir um fechamento (`cash_register_closings`).

---

# 8. Categorias de produtos — Products Categories

A tabela **`products_categories`** organiza os produtos em categorias.

Cada categoria recebe um identificador único (`category_no`) e possui um nome que representa seu grupo.

Exemplos:

- Mercearia.
- Bebidas.
- Higiene pessoal.
- Limpeza.
- Hortifruti.
- Açougue.
- Laticínios.

### Principais responsabilidades

- Organizar os produtos por categoria.
- Facilitar consultas e filtros.
- Permitir análises de vendas por departamento ou grupo de produtos.

### Relacionamentos

- Uma categoria pode estar associada a diversos produtos (`products`).

---

# 9. Produtos — Products

A tabela **`products`** armazena o cadastro geral dos produtos comercializados pela empresa.

O cadastro é independente das unidades físicas, permitindo que um mesmo produto seja disponibilizado em diferentes lojas sem precisar duplicar suas informações gerais.

### Principais responsabilidades

- Identificar individualmente os produtos.
- Armazenar o nome e a categoria.
- Registrar códigos internos e códigos de barras.
- Definir a unidade de medida utilizada na comercialização.

### Principais campos

| Campo | Descrição |
|---|---|
| `product_no` | Identificador único do produto |
| `product_name` | Nome do produto |
| `category_no` | Categoria à qual pertence |
| `product_code` | Código interno do produto |
| `barcode` | Código de barras |
| `unit_of_measure` | Unidade de comercialização, como unidade, kg ou caixa |

### Relacionamentos

- Um produto pertence a uma categoria.
- Um produto pode estar disponível em diferentes unidades por meio de `store_products`.

---

# 10. Produtos por unidade — Store Products

A tabela **`store_products`** estabelece o relacionamento entre os produtos cadastrados e as lojas onde são comercializados.

Essa separação permite que cada unidade possua informações comerciais próprias para um mesmo produto.

Por exemplo, um determinado produto pode ser comercializado em duas lojas diferentes, mas possuir preços e disponibilidade distintos em cada uma.

### Principais responsabilidades

- Relacionar produtos às unidades.
- Registrar o preço de venda praticado por cada loja.
- Controlar a disponibilidade comercial do produto.
- Servir como referência para o controle de estoque e os itens vendidos.

### Relacionamentos

- Cada registro está associado a uma loja.
- Cada registro está associado a um produto.
- Cada registro pode possuir um controle de estoque em `inventory`.
- Cada registro pode aparecer em diferentes itens de venda (`sale_items`).

---

# 11. Estoque — Inventory

A tabela **`inventory`** mantém o registro da quantidade atual disponível de cada produto em determinada unidade.

O relacionamento é realizado por meio de `store_product_no`, permitindo que o estoque seja controlado individualmente para cada combinação de produto e loja.

### Principais responsabilidades

- Registrar a quantidade atual disponível.
- Manter a data da última atualização.
- Permitir consultas sobre a disponibilidade dos produtos em cada unidade.

### Exemplo conceitual

Um mesmo produto pode apresentar diferentes quantidades disponíveis:

| Produto | Unidade | Quantidade |
|---|---|---:|
| Arroz 5 kg | Mongaguá | 150 |
| Arroz 5 kg | Praia Grande | 90 |
| Arroz 5 kg | Itanhaém | 210 |

A estrutura atual mantém a posição do estoque, mas ainda não registra individualmente as operações responsáveis pelas alterações dessas quantidades.

O histórico de entradas, saídas, perdas e ajustes será implementado posteriormente por meio de uma tabela específica de movimentações de estoque.

---

# 12. Formas de pagamento — Payments

A tabela **`payments`** mantém os tipos de pagamento aceitos pelo sistema.

Cada forma de pagamento possui um identificador único (`payment_id`).

### Formas de pagamento previstas

- `credit`: cartão de crédito.
- `debit`: cartão de débito.
- `money`: dinheiro.
- `pix`: Pix.
- `voucher`: vale-alimentação ou outro tipo de voucher.

### Principais responsabilidades

- Centralizar os tipos de pagamento.
- Evitar a repetição de descrições em cada venda.
- Permitir identificar as diferentes modalidades utilizadas nas transações.

---

# 13. Vendas — Sales

A tabela **`sales`** representa as vendas realizadas nas unidades da empresa.

Cada venda possui um identificador único (`sale_no`) e está vinculada a uma sessão de caixa por meio de `session_no`.

### Principais responsabilidades

- Registrar cada operação de venda.
- Identificar a sessão de caixa responsável.
- Registrar a data e o horário da operação.
- Armazenar o valor total da venda.
- Controlar o status da operação.

### Status disponíveis

| Status | Significado |
|---|---|
| `completed` | Venda concluída |
| `cancelled` | Venda cancelada |
| `pending` | Venda pendente |

### Relacionamentos

- Uma venda pertence a uma sessão de caixa.
- Uma venda pode possuir diversos itens (`sale_items`).
- Uma venda pode possuir um ou mais pagamentos (`sale_payments`).
- Uma venda pode estar associada a devoluções (`sale_returns`).

---

# 14. Itens de venda — Sale Items

A tabela **`sale_items`** armazena os produtos e as respectivas quantidades comercializadas em cada venda.

Enquanto a tabela `sales` representa a operação como um todo, `sale_items` detalha quais produtos participaram daquela operação.

### Principais responsabilidades

- Identificar os produtos vendidos.
- Registrar a quantidade comercializada.
- Armazenar o preço unitário praticado no momento da venda.
- Permitir analisar o desempenho individual dos produtos.

O campo `unit_price` é importante porque preserva o preço praticado durante a venda, independentemente de futuras alterações no cadastro comercial do produto.

### Relacionamentos

- Cada item pertence a uma venda.
- Cada item referencia um produto disponibilizado em determinada loja por meio de `store_product_no`.
- Um item pode aparecer em registros de devolução (`sale_return_items`).

---

# 15. Pagamentos das vendas — Sale Payments

A tabela **`sale_payments`** registra os pagamentos associados às vendas.

Essa estrutura permite que uma mesma venda utilize diferentes formas de pagamento.

Por exemplo:

Uma venda de R$ 200,00 pode ser dividida entre R$ 100,00 em dinheiro e R$ 100,00 no cartão de crédito.

### Principais responsabilidades

- Associar pagamentos às vendas.
- Identificar a forma de pagamento utilizada.
- Registrar o valor correspondente a cada pagamento.
- Controlar o status de cada transação.

### Status disponíveis

| Status | Significado |
|---|---|
| `pending` | Pagamento pendente |
| `approved` | Pagamento aprovado |
| `rejected` | Pagamento rejeitado |
| `cancelled` | Pagamento cancelado |
| `refunded` | Pagamento reembolsado |

---

# 16. Histórico dos pagamentos — Sale Payments Events

A tabela **`sale_payments_events`** mantém o histórico das alterações de status dos pagamentos.

Dessa maneira, é possível registrar mudanças ocorridas durante o processamento de uma transação.

### Exemplo conceitual

Um pagamento pode passar pelos seguintes estados:

1. `pending`: pagamento iniciado.
2. `approved`: pagamento aprovado.
3. `refunded`: pagamento reembolsado.

Cada alteração pode ser registrada com o status anterior, o novo status e a data e horário do evento.

### Principais responsabilidades

- Registrar alterações de status.
- Preservar o histórico das transações.
- Permitir auditoria e investigação de ocorrências relacionadas aos pagamentos.

---

# 17. Devoluções — Sale Returns

A tabela **`sale_returns`** representa as operações de devolução relacionadas às vendas realizadas.

Cada devolução está associada a uma venda original por meio de `sale_no`.

### Principais responsabilidades

- Registrar solicitações de devolução.
- Identificar a venda original.
- Registrar a data e o horário da devolução.
- Armazenar o motivo informado.

Uma venda pode possuir registros de devolução, permitindo manter o histórico de ocorrências posteriores à sua conclusão.

---

# 18. Itens devolvidos — Sale Return Items

A tabela **`sale_return_items`** identifica quais produtos e quantidades foram devolvidos em determinada operação.

Ela relaciona os registros de devolução aos itens da venda original.

### Principais responsabilidades

- Identificar os produtos devolvidos.
- Registrar a quantidade devolvida.
- Relacionar a devolução ao item originalmente comercializado.

Uma validação deverá garantir que a quantidade devolvida não ultrapasse a quantidade efetivamente comprada, considerando também devoluções anteriores.

---

# 19. Reembolsos — Refunds

A tabela **`refunds`** registra os valores financeiros associados às devoluções.

Cada registro está relacionado a uma operação de devolução por meio de `return_no`.

### Principais responsabilidades

- Registrar o valor reembolsado.
- Relacionar o reembolso à devolução correspondente.
- Registrar a data e o horário da operação.

Essa separação permite distinguir a ocorrência física ou comercial da devolução de sua respectiva compensação financeira.

---

# 20. Fechamento de caixa — Cash Register Closings

A tabela **`cash_register_closings`** registra os resultados do fechamento de uma sessão de caixa.

Seu objetivo é armazenar os valores apurados durante a conferência final da operação.

### Principais campos

| Campo | Descrição |
|---|---|
| `session_no` | Sessão de caixa encerrada |
| `total_sales_amount` | Valor total das vendas da sessão |
| `expected_cash` | Valor esperado em dinheiro físico |
| `counted_cash` | Valor efetivamente contado |
| `cash_difference` | Diferença entre o valor esperado e o contado |

### Principais responsabilidades

- Registrar o fechamento de cada sessão.
- Armazenar os valores financeiros apurados.
- Permitir identificar diferenças entre o dinheiro esperado e o dinheiro contado.
- Fornecer informações para auditoria e análise das operações de caixa.

A estrutura atual permite apenas um fechamento por sessão, por meio da restrição `UNIQUE` em `session_no`.

---

# 21. Funcionalidades planejadas

A estrutura atual representa a base operacional inicial do projeto. Algumas funcionalidades ainda serão implementadas para ampliar a capacidade de controle e rastreabilidade das operações.

### Fornecedores e compras

Serão implementadas tabelas para cadastrar fornecedores, relacioná-los aos produtos comercializados e registrar pedidos e recebimentos de mercadorias.

O objetivo é permitir acompanhar a origem dos produtos, os volumes adquiridos, os custos de aquisição e as operações de abastecimento das unidades.

### Movimentações de estoque

Será implementado um histórico de movimentações para registrar as alterações nas quantidades disponíveis em cada unidade.

Entre as movimentações previstas estão:

- Entrada de mercadorias.
- Saída por venda.
- Devolução de produtos.
- Perdas e avarias.
- Ajustes de inventário.
- Transferências entre unidades.

### Controle de lotes e validade

Será desenvolvido um controle de lotes para identificar diferentes remessas de um mesmo produto.

Essa estrutura permitirá acompanhar quantidades, datas de recebimento e vencimento, contribuindo para a rastreabilidade das mercadorias e o controle de perdas.

### Promoções e descontos

Serão desenvolvidas tabelas para cadastrar promoções e relacioná-las aos produtos e às unidades participantes.

O objetivo é registrar condições comerciais especiais e permitir analisar seus efeitos sobre as vendas.

### Movimentações de caixa

Será implementado um histórico de movimentações financeiras relacionadas ao dinheiro físico presente nas gavetas dos caixas.

Entre as movimentações previstas estão:

- Abertura de caixa.
- Entradas provenientes de vendas em dinheiro.
- Suprimentos.
- Sangrias.
- Reembolsos em dinheiro.

Essa funcionalidade complementará os registros de fechamento de caixa.

---

# 22. Objetivo analítico do projeto

Além de organizar as operações, o banco de dados servirá como fonte para futuras análises gerenciais.

A partir dos registros operacionais, será possível desenvolver processos de extração, transformação e carregamento de dados (ETL), alimentando uma estrutura analítica separada.

Essa estrutura permitirá produzir indicadores e relatórios sobre diferentes aspectos do negócio, como:

- Faturamento por unidade.
- Desempenho de vendas por produto e categoria.
- Comparação entre lojas.
- Volume de vendas por período.
- Participação das formas de pagamento.
- Giro e disponibilidade de estoque.
- Perdas e produtos próximos do vencimento.
- Desempenho de promoções.
- Diferenças encontradas nos fechamentos de caixa.

A proposta é transformar os dados operacionais em informações organizadas e úteis para apoiar a tomada de decisões.

---

# 23. Considerações finais

A estrutura atual do banco de dados estabelece a base para representar as principais operações de uma rede de supermercados.

A separação das entidades permite organizar os dados de maneira estruturada, reduzir redundâncias e estabelecer relacionamentos entre as diferentes áreas operacionais.

As próximas etapas do desenvolvimento estarão concentradas na implementação dos processos de compras, fornecedores, movimentações de estoque, controle de lotes, promoções e movimentações financeiras de caixa.

Com a conclusão dessas etapas, o projeto terá uma base operacional mais completa para alimentar processos de análise de dados e geração de indicadores gerenciais.