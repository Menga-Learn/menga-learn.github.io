## Scenario

Un'azienda di noleggio biciclette ha nello strato silver queste tabelle normalizzate:

- `noleggi` (`id_noleggio`, `id_cliente`, `id_bici`, `id_stazione_partenza`, `inizio`, `fine`, `importo`)
- `clienti` (`id_cliente`, `nome`, `id_citta`), `citta` (`id_citta`, `nome_citta`, `regione`)
- `bici` (`id_bici`, `id_modello`), `modelli` (`id_modello`, `nome_modello`, `tipo`)
- `stazioni` (`id_stazione`, `nome`, `id_citta`)

Gli analisti devono rispondere rapidamente a domande come "durata media dei noleggi per tipo di bici e regione, per mese".

## Consegna

1. Disegna (a parole) uno schema a stella per lo strato gold: tabella dei fatti, dimensioni, grana.
2. Scrivi il SQL per creare la dimensione bici e la tabella dei fatti.
3. Spiega quando sceglieresti invece un fiocco di neve o un Data Vault.

<!-- SOLUZIONE -->

**1. Schema a stella**

- **Grana**: una riga per noleggio.
- **Fatti** `fatti_noleggi`: chiavi verso le dimensioni + misure `importo`, `durata_minuti`.
- **Dimensioni** denormalizzate:
  - `dim_cliente` (cliente + città + regione in un'unica tabella);
  - `dim_bici` (bici + modello + tipo);
  - `dim_stazione` (stazione + città + regione);
  - `dim_data` (data, mese, trimestre, anno, giorno della settimana).

**2. SQL**

~~~sql
CREATE OR REPLACE TABLE prod.gold.dim_bici AS
SELECT b.id_bici, m.nome_modello, m.tipo
FROM prod.silver.bici b
JOIN prod.silver.modelli m ON m.id_modello = b.id_modello;

ALTER TABLE prod.gold.dim_bici ALTER COLUMN id_bici SET NOT NULL;
ALTER TABLE prod.gold.dim_bici ADD CONSTRAINT pk_bici PRIMARY KEY (id_bici);

CREATE OR REPLACE TABLE prod.gold.fatti_noleggi AS
SELECT n.id_noleggio,
       n.id_cliente,
       n.id_bici,
       n.id_stazione_partenza                       AS id_stazione,
       CAST(date_format(n.inizio, 'yyyyMMdd') AS INT) AS data_key,
       timestampdiff(MINUTE, n.inizio, n.fine)       AS durata_minuti,
       n.importo
FROM prod.silver.noleggi n;
~~~

La domanda degli analisti diventa un join a stella semplice:

~~~sql
SELECT d.mese, b.tipo, s.regione, avg(f.durata_minuti) AS durata_media
FROM prod.gold.fatti_noleggi f
JOIN prod.gold.dim_bici b     ON b.id_bici = f.id_bici
JOIN prod.gold.dim_stazione s ON s.id_stazione = f.id_stazione
JOIN prod.gold.dim_data d     ON d.data_key = f.data_key
GROUP BY ALL;
~~~

**3. Alternative**

- **Fiocco di neve**: se le dimensioni sono molto grandi e la ridondanza (es. regione ripetuta) crea problemi di manutenzione; costa più join.
- **Data Vault**: nello strato **silver**, se i dati arrivano da molte sorgenti che cambiano spesso e serve conservare tutta la storia; sopra si costruiscono comunque stelle gold per la BI.
