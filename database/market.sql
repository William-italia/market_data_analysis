
DROP DATABASE IF EXISTS market;
CREATE DATABASE market;

\connect market

DROP TABLE IF EXISTS stores;

CREATE TABLE stores (
    store_no        INT             NOT NULL,
    store_name      VARCHAR(100)    NOT NULL,
    cnpj            CHAR(14)        NOT NULL UNIQUE,
    cidade          VARCHAR(100)    NOT NULL,
    estado          CHAR(2)         NOT NULL,
    endereco        VARCHAR(200),
    cep             CHAR(8),
    opening_date    DATE            NOT NULL,
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
    updated_at      DATE,
    created_at      TIMESTAMPTZ       NOT NULL DEFAULT CURRENT_TIMESTAMP,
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
    updated_at      DATE,
    PRIMARY KEY(emp_no)
);

CREATE TABLE cash_register (
    register_no     INT             NOT NULL,
    store_no        INT             NOT NULL REFERENCES stores(store_no),
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
    PRIMARY KEY(register_no)
);

CREATE TABLE cashiers (
    cashier_co      INT             NOT NULL,
    emp_no          INT             NOT NULL REFERENCES employees(emp_no),
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
    PRIMARY KEY(cashier_co)
);

CREATE TABLE cash_register_sessions (
    session_no      BIGINT          GENERATED ALWAYS AS IDENTITY,
    register_no     INT             NOT NULL REFERENCES cash_register(register_no),
    cashier_co      INT             NOT NULL REFERENCES cashiers(cashier_co),
    opened_at       TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    closed_at       TIMESTAMPTZ,
    PRIMARY KEY(session_no)
);

-- produtos

CREATE TABLE products_categories (
    category_no     BIGINT          GENERATED ALWAYS AS IDENTITY,
    category_name   VARCHAR(50)     NOT NULL,
    PRIMARY KEY(category_no)
);

CREATE TABLE products (
    product_no      BIGINT          GENERATED ALWAYS AS IDENTITY,
    product_name    VARCHAR(80)     NOT NULL,
    category_no     BIGINT          NOT NULL REFERENCES products_categories(category_no),
    product_code    VARCHAR(50)     NOT NULL UNIQUE,
    barcode         VARCHAR(14)     NOT NULL UNIQUE,
    unit_of_measure VARCHAR(10)     NOT NULL, -- unidade, kg, caixa
    PRIMARY KEY(product_no)
);

CREATE TABLE store_products (
    store_product_no BIGINT         GENERATED ALWAYS AS IDENTITY,
    store_no         INT            NOT NULL REFERENCES stores(store_no),
    product_no       BIGINT         NOT NULL REFERENCES products(product_no),
    unit_price       NUMERIC(12, 2) NOT NULL,
    is_available     BOOLEAN        NOT NULL DEFAULT TRUE,
    PRIMARY KEY(store_product_no),
    UNIQUE(store_no, product_no)
);

CREATE TABLE inventory (
    inventory_no     BIGINT          GENERATED ALWAYS AS IDENTITY,
    store_product_no BIGINT          NOT NULL UNIQUE REFERENCES store_products(store_product_no),
    quantity         NUMERIC(12, 2)  NOT NULL DEFAULT 0,
    updated_at       TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(inventory_no)
);

-- vendas

CREATE TABLE payments (
    payment_id      INT             GENERATED ALWAYS AS IDENTITY,
    payment_type    VARCHAR(10)     NOT NULL CHECK (
        payment_type IN ('credit', 'debit', 'money', 'pix', 'voucher')
    ),
    PRIMARY KEY(payment_id)
);

CREATE TABLE sales (
    sale_no         BIGINT          GENERATED ALWAYS AS IDENTITY,
    session_no      BIGINT          NOT NULL REFERENCES cash_register_sessions(session_no),
    sale_datetime   TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    sale_status     VARCHAR(20)     NOT NULL DEFAULT 'completed' CHECK (
        sale_status IN ('completed', 'cancelled', 'pending')
    ),
    total_amount    NUMERIC(12, 2)  NOT NULL,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(sale_no)
);

CREATE TABLE sale_payments (
    sale_pay_id     BIGINT          GENERATED ALWAYS AS IDENTITY,
    sale_no         BIGINT          NOT NULL REFERENCES sales(sale_no),
    payment_id      INT             NOT NULL REFERENCES payments(payment_id),
    value_pay       NUMERIC(12, 2)  NOT NULL,
    payment_status  VARCHAR(20)     NOT NULL DEFAULT 'approved' CHECK (
        payment_status IN ('pending', 'approved', 'rejected', 'cancelled', 'refunded')
    ),
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(sale_pay_id)
);

CREATE TABLE sale_payments_events (
    event_id        BIGINT          GENERATED ALWAYS AS IDENTITY,
    sale_pay_id     BIGINT          NOT NULL REFERENCES sale_payments(sale_pay_id),
    previous_status VARCHAR(20),
    new_status      VARCHAR(20)     NOT NULL,
    event_datetime  TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(event_id)
);

CREATE TABLE sale_items (
    sale_item_no    BIGINT          GENERATED ALWAYS AS IDENTITY,
    store_product_no  BIGINT          NOT NULL REFERENCES store_products(store_product_no),
    sale_no         BIGINT          NOT NULL REFERENCES sales(sale_no),
    quantity        NUMERIC(12, 2)  NOT NULL,
    unit_price      NUMERIC(12, 2)  NOT NULL,
    -- PROMOCOES seram puxadas de outra tabela
    PRIMARY KEY(sale_item_no)
);

-- returns

CREATE TABLE sale_returns (
    return_no       BIGINT          GENERATED ALWAYS AS IDENTITY,
    return_datetime TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    return_reason   VARCHAR(100),
    sale_no         BIGINT          NOT NULL REFERENCES sales(sale_no),
    -- refunded_id  BIGINT          NOT NULL REFERENCES refunds(refunded_id),
    PRIMARY KEY(return_no)
);

CREATE TABLE sale_return_items (
    return_item_no  BIGINT          GENERATED ALWAYS AS IDENTITY,
    return_no       BIGINT          NOT NULL REFERENCES sale_returns(return_no),
    sale_item_no    BIGINT          NOT NULL REFERENCES sale_items(sale_item_no),
    quantity_return INT             NOT NULL, -- NN PODE SER MAIOR Q A QUANTIDADE COMPRADA
    PRIMARY KEY(return_item_no)
);

CREATE TABLE refunds (
    refund_no       BIGINT          GENERATED ALWAYS AS IDENTITY,
    return_no       BIGINT          NOT NULL REFERENCES sale_returns(return_no),
    refunded_amount NUMERIC(12, 2)  NOT NULL,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(refund_no)
);

CREATE TABLE cash_register_closings (
    closing_no          BIGINT          GENERATED ALWAYS AS IDENTITY,
    session_no          BIGINT          NOT NULL UNIQUE REFERENCES cash_register_sessions(session_no),
    total_sales_amount  NUMERIC(12, 2)  NOT NULL,
    expected_cash       NUMERIC(12, 2)  NOT NULL,
    counted_cash        NUMERIC(12, 2)  NOT NULL,
    cash_difference     NUMERIC(12, 2)  NOT NULL,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(closing_no)
);

-- movimentações relacionadas a dinheiro fisico, gaveta | testar

-- CREATE TABLE cash_register_movements (
--     movement_no     BIGINT          GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
--     session_no      BIGINT          NOT NULL REFERENCES cash_register_sessions(session_no),

--     movement_type   VARCHAR(20)     NOT NULL CHECK (
--         movement_type IN (
--             'opening',
--             'cash_sale',
--             'withdrawal',
--             'cash_in',
--             'refund'
--         )
--     ),

--     amount          NUMERIC(12, 2)  NOT NULL CHECK (amount > 0),

--     created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP
-- );

-- tabela de promoções, fornecedores, items comprados do fornecedor, inventario dos lotes

-- gerentes

CREATE TABLE managers (
    manager_no      INT             GENERATED ALWAYS AS IDENTITY,
    emp_no          INT             NOT NULL REFERENCES employees(emp_no),
    store_no        INT             NOT NULL REFERENCES stores(store_no),
    start_date      DATE            NOT NULL DEFAULT CURRENT_DATE,
    end_date        DATE,
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(manager_no)
);
