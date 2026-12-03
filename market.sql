DROP DATABASE IF EXISTS market;
CREATE DATABASE market;

\connect market

DROP TABLE IF EXISTS stores,

CREATE TABLE stores (
    store_no        INT            NOT NULL,
    store_name      VARCHAR(100)   NOT NULL,
    cnpj            CHAR(14) NOT   NULL UNIQUE,
    cidade          VARCHAR(100)   NOT NULL,
    estado          CHAR(4)        NOT NULL,
    endereco        VARCHAR(200),
    cep             CHAR(8),
    opening_date    DATE           NOT NULL,
    is_active       BOOLEAN        NOT NULL DEFAULT TRUE,
    updated_at      DATE,
    created_at      TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP
    PRIMARY KEY(store_no)
);

CREATE TABLE employees (
    emp_no          INT             GENERATED ALWAYS AS IDENTITY,
    birth_date      DATE            NOT NULL,
    first_name      VARCHAR(14)     NOT NULL,
    last_name       VARCHAR(16)     NOT NULL,
    gender          CHAR(1)         NOT NULL CHECK (gender IN ('M', 'F')),
    hire_date       DATE            NOT NULL,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATE
    PRIMARY KEY(emp_no)
);

CREATE TABLE cash_register (
    register_no     INT             NOT NULL,
    store_no        INT             NOT NULL REFERENCES stores(store_no),
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE
    PRIMARY KEY(register_no)
);

CREATE TABLE cashiers (
    cashier_co      INT             NOT NULL,
    emp_no          INT             NOT NULL REFERENCES employees(emp_no),
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE
    PRIMARY KEY(cashier_co)
);

CREATE TABLE cash_register_sessions (
    session_no      BIGINT          GENERATED ALWAYS AS IDENTITY,
    register_no     INT             NOT NULL REFERENCES cash_register(register_no),
    cashier_co      INT             NOT NULL REFERENCES cashiers(cashier_co),
    opened_at       TIMESTAMPTZ     NOT NULL,
    closed_at       TIMESTAMPTZ,
    PRIMARY KEY(session_no)
);

CREATE TABLE payments (
    payment_id      INT             GENERATED ALWAYS AS IDENTITY,
    payment_type    VARCHAR(10)     NOT NULL CHECK (payment_type IN ('crédito', 'débito', 'dinheiro', 'pix', 'voucher')),
    PRIMARY KEY(payment_id)
);

CREATE TABLE sales (
    sale_no         BIGINT          GENERATED ALWAYS AS IDENTITY,
    session_no      BIGINT          NOT NULL REFERENCES cash_register_sessions(session_no),
    sale_datetime   TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    total_amount    NUMERIC(12, 2)  NOT NULL,

    created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(sale_no)
);


CREATE TABLE sale_payments (
    sales_no        BIGINT          NOT NULL REFERENCES sales(sale_no), 
    payment_id      INT             NOT NULL REFERENCES payments(payment_id) 
    value_pay       NUMERIC(12, 2)  NOT NULL,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
);
-- tabelas payments com id de sale para possibilitar q a venda tenha x metodos de pagamento 

CREATE TABLE sale_items (
    sale_items_no   BIGINT          GENERATED ALWAYS AS IDENTITY,
    product_no      BIGINT          NOT NULL REFERENCES products(product_no),
    sale_no         BIGINT          NOT NULL REFERENCES sale(sale_no),
    quantity        INT             NOT NULL,
    crr_unit_price  NUMERIC(12, 2)  NOT NULL,
    -- PROMOCOES seram puxadas de outra tabela 
    PRIMARY KEY(sale_items_no)
);


CREATE TABLE n(
    _no     INT     NOT NULL,
    PRIMARY KEY(_no)
);

CREATE TABLE n(
    _no     INT     NOT NULL,
    PRIMARY KEY(_no)
);

CREATE TABLE n(
    _no     INT     NOT NULL,
    PRIMARY KEY(_no)
);

CREATE TABLE n(
    _no     INT     NOT NULL,
    PRIMARY KEY(_no)
);


CREATE TABLE cash_register_closings (
    closing_no      BIGINT          GENERATED ALWAYS AS IDENTITY,
    session_no      BIGINT          NOT NULL REFERENCES cash_register_sessions(session_no),

    -- quantidade de vendas q o caixa fez separado por tipo de pagamento
    -- total q o caixa fez
    -- quebra sobra/falta
    -- essa tabela provavelmente irá puxar dados de outras e salvar o resumo aqui..

    PRIMARY KEY(_no)
);
