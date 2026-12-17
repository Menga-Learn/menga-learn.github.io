## Scenario

Nel catalog `analytics` lo schema `marketing` contiene `campagne`, `contatti` (con le colonne `email` e `telefono`) e un volume `report`. Le richieste:

1. il gruppo `marketing_analisti` deve leggere tutte le tabelle dello schema, comprese quelle future, e leggere i file del volume;
2. lo stesso gruppo non deve vedere in chiaro email e telefono; solo `privacy_team` sì;
3. il gruppo `tutti_dipendenti` deve poter **scoprire** le tabelle del catalog nella ricerca senza leggerne i dati;
4. la tabella `contatti`, creata da Marco che sta per cambiare reparto, deve appartenere al gruppo `data_owner_marketing`;
5. un'agenzia esterna con il suo account Databricks deve ricevere la tabella `campagne`.

## Consegna

Scrivi le istruzioni SQL (o descrivi l'azione) per ogni punto.

<!-- SOLUZIONE -->

~~~sql
-- 1. lettura dello schema e del volume
GRANT USE CATALOG ON CATALOG analytics TO `marketing_analisti`;
GRANT USE SCHEMA, SELECT, READ VOLUME ON SCHEMA analytics.marketing TO `marketing_analisti`;

-- 2. dati personali visibili solo a privacy_team
CREATE OR REPLACE FUNCTION analytics.sicurezza.maschera_pii(valore STRING)
RETURN CASE WHEN is_account_group_member('privacy_team') THEN valore ELSE '***' END;
ALTER TABLE analytics.marketing.contatti ALTER COLUMN email    SET MASK analytics.sicurezza.maschera_pii;
ALTER TABLE analytics.marketing.contatti ALTER COLUMN telefono SET MASK analytics.sicurezza.maschera_pii;

-- 3. scoprire senza leggere
GRANT BROWSE ON CATALOG analytics TO `tutti_dipendenti`;

-- 4. proprietà a un gruppo
ALTER TABLE analytics.marketing.contatti OWNER TO `data_owner_marketing`;
~~~

5. **Delta Sharing**: creare uno **share** con la tabella `campagne` e un **recipient** per l'agenzia (condivisione Databricks-to-Databricks), poi `GRANT SELECT ON SHARE ... TO RECIPIENT ...`. I dati non vengono copiati.

**Note**

- Concedere `SELECT` sullo **schema** copre anche le tabelle future, grazie all'ereditarietà.
- In alternativa alle maschere si può esporre una **vista dinamica** senza PII; con molte tabelle conviene taggare le colonne (`pii`) e usare una policy **ABAC**.
- Concedere la proprietà a un gruppo evita che l'oggetto resti "orfano" quando una persona lascia il team.
