## Tre modelli per l'analisi

### Schema a stella (star schema)

Una **tabella dei fatti** al centro (eventi misurabili: righe d'ordine, con chiavi e misure come quantità e importo) e **tabelle delle dimensioni** intorno (cliente, prodotto, data, negozio), **denormalizzate**: ogni dimensione è una sola tabella.

- Pochi join, query semplici e veloci: è il modello preferito da dashboard, Genie e strumenti BI.

### Schema a fiocco di neve (snowflake)

Come la stella, ma le dimensioni sono **normalizzate** in più tabelle (prodotto → sottocategoria → categoria).

- Meno ridondanza, ma **più join** e query più complesse.

### Data Vault

Modello pensato per **integrare molte sorgenti** e conservare la storia in modo flessibile:

- **Hub**: le chiavi di business (es. codice cliente);
- **Link**: le relazioni tra hub (cliente–ordine);
- **Satellite**: gli attributi descrittivi con la loro storia (indirizzo, segmento, con date di validità).

È robusto ai cambiamenti delle sorgenti, ma non è comodo da interrogare direttamente: sopra si costruiscono stelle per la BI.

## Rispetto all'architettura medallion

| Strato | Modello tipico |
|---|---|
| **Bronze** | Dati grezzi come arrivano dalle sorgenti |
| **Silver** | Dati puliti e integrati, spesso in forma normalizzata (3NF) o **Data Vault** |
| **Gold** | **Stelle** (o fiocchi di neve) e tabelle aggregate pronte per il consumo |

## In Databricks SQL

~~~sql
CREATE TABLE prod.gold.dim_cliente (
  sk_cliente BIGINT GENERATED ALWAYS AS IDENTITY,
  codice_cliente STRING,
  nome STRING, segmento STRING, regione STRING,
  CONSTRAINT pk_cliente PRIMARY KEY (sk_cliente)
);

CREATE TABLE prod.gold.fatti_vendite (
  sk_cliente BIGINT, sk_prodotto BIGINT, data_key INT,
  quantita INT, importo DECIMAL(12,2),
  CONSTRAINT fk_cliente FOREIGN KEY (sk_cliente) REFERENCES prod.gold.dim_cliente
);
~~~

- Le **chiavi surrogate** si generano con colonne `IDENTITY`.
- Le chiavi primarie ed esterne in Unity Catalog sono **informative** (non vengono imposte), ma documentano il modello e aiutano ottimizzatore, strumenti BI e Genie a capire i join.
- Le **dimensioni che cambiano nel tempo** (SCD di tipo 2) si gestiscono con colonne di validità (`valido_da`, `valido_a`, `corrente`).
