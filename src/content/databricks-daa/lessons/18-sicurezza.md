## Il nome a tre livelli e i privilegi

In Unity Catalog ogni oggetto ha un nome `catalog.schema.oggetto` (tabella, vista, volume, funzione, modello). I privilegi si **ereditano** verso il basso: un `SELECT` concesso su uno schema vale per tutte le sue tabelle, anche quelle future.

Per leggere una tabella servono **tre** privilegi:

~~~sql
GRANT USE CATALOG ON CATALOG prod TO `analisti`;
GRANT USE SCHEMA  ON SCHEMA  prod.vendite TO `analisti`;
GRANT SELECT      ON TABLE   prod.vendite.ordini TO `analisti`;
~~~

| Privilegio | Consente |
|---|---|
| `USE CATALOG`, `USE SCHEMA` | Accedere al contenitore (prerequisito) |
| `BROWSE` | Vedere i metadati senza leggere i dati |
| `SELECT` | Leggere tabelle e viste |
| `MODIFY` | Inserire, aggiornare, eliminare righe |
| `CREATE TABLE`, `CREATE VIEW`... | Creare oggetti nello schema |
| `READ VOLUME`, `WRITE VOLUME` | Leggere e scrivere file nei volumi |
| `ALL PRIVILEGES` | Tutti i privilegi (tranne la proprietà) |

Non esiste `DENY`: si concede e si revoca (`REVOKE SELECT ON TABLE ... FROM ...`). Buona pratica: concedere a **gruppi**, non a singoli utenti, secondo il **minimo privilegio**.

## Proprietà degli oggetti

Il **proprietario** (owner) di un oggetto ha tutti i diritti su di esso e può concedere permessi. Chi crea un oggetto ne diventa proprietario: per gli oggetti di produzione è meglio trasferire la proprietà a un **gruppo** o a un service principal, così non dipende da una persona che può lasciare l'azienda.

~~~sql
ALTER TABLE prod.vendite.ordini OWNER TO `team_dati`;
SHOW GRANTS ON TABLE prod.vendite.ordini;
~~~

## Oggetti del workspace

Dashboard, query, Genie space, alert, notebook e SQL warehouse hanno **ACL proprie** (CAN VIEW, CAN RUN, CAN EDIT, CAN MANAGE; CAN USE per i warehouse), separate dai privilegi sui dati. Condividere una dashboard non dà accesso alle tabelle, a meno che non sia pubblicata con credenziali incorporate.

## Condivisione dei dati

- Tra workspace collegati allo **stesso metastore**: basta concedere i privilegi (eventualmente legando un catalog solo ad alcuni workspace).
- Con **altre organizzazioni** o altri metastore: **Delta Sharing** (share + recipient), senza copiare i dati.

## Proteggere i dati personali (PII)

- **Classifica** le colonne con tag governati (`pii = email`) e usa la classificazione automatica dei dati per scoprirle.
- **Maschere di colonna** e **filtri di riga** (anche tramite policy ABAC basate sui tag) oppure **viste dinamiche**: mostrano i dati in chiaro solo ai gruppi autorizzati.
- Concedi l'accesso a viste o tabelle gold **senza** PII, invece che alle tabelle grezze.
- Conserva i file in **volumi** e tabelle **gestite** governate da Unity Catalog, non in percorsi cloud accessibili direttamente.
- Usa gli **audit log** (`system.access.audit`) per verificare chi accede ai dati sensibili.
