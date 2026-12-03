# Design e decisões 

### Stores

A tabela **`stores`** armazena as informações cadastrais e de identificação das unidades físicas da empresa.

Cada registro representa uma loja, identificada por um número único (store_no), permitindo distinguir as diferentes unidades da rede.

### Principais responsabilidades:

-   Identifica individualmente cada unidade da empresa
-   Armazena informações cadastrais, como _nome_, _cnpj_, _localização_.
-   Registra a data de inauguração da unidade.
-   Controla o status operacional da loja.
-   Registrar as datas de criação e atualização de dados.

###  Relacionamentos:

- Uma loja pode possuir múltiplos caixas físicos **_(cash_register)_**.
- Assim como multiplas vendas **_(sales)_**.

- como vai funcionar o estoque e produtos





### **Tabelas Sales and Payments**

A estrutura de vendas e pagamentos foi separada para permitir que uma única venda possua múltiplas modalidades de pagamento.

A tabela **`sales`** armazena informações gerais da operação comercial, enquanto **`sale_payments`**
registra individualmente as transações financeiras associadas à venda.

essa separação permite representar cenários como pagamentos divididos entre _crédito_, _débito_, _dinheiro_ e _Pix_.