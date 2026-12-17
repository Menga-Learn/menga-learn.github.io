Un analista spende molto tempo a **trovare il dato giusto**. Unity Catalog offre tre strumenti: la ricerca, i contrassegni di certificazione e i **tag governati**, oltre al **lineage**.

## Trovare i dati

- La **ricerca** del workspace trova tabelle, viste, dashboard e Genie space per nome, commento e tag. Chi ha il privilegio `BROWSE` vede i metadati di un oggetto anche senza poterne leggere i dati, e può chiedere l'accesso.
- I **commenti** su tabelle e colonne (anche generati con l'AI) rendono la ricerca e Genie molto più efficaci.
- Le tabelle **certificate** compaiono con un contrassegno: sono la scelta da preferire per i report. Le tabelle **deprecate** avvisano chi le usa di passare a un'alternativa.

## Tag governati

I **tag** sono coppie chiave/valore su catalog, schemi, tabelle, colonne e volumi. I **tag governati** sono definiti a livello di **account** con una *tag policy*: valori ammessi (es. `classificazione` = `pubblico` | `interno` | `riservato`) e chi può assegnarli. Così i tag restano coerenti e possono guidare le policy di accesso (ABAC).

~~~sql
ALTER TABLE prod.vendite.clienti SET TAGS ('classificazione' = 'riservato');
ALTER TABLE prod.vendite.clienti ALTER COLUMN email SET TAGS ('pii' = 'email');

-- trovare le colonne con dati personali
SELECT table_name, column_name, tag_value
FROM prod.information_schema.column_tags
WHERE tag_name = 'pii';
~~~

In Catalog Explorer i tag si aggiungono anche dalla scheda **Overview** della tabella.

## Lineage, anche esterno

Il **lineage** è raccolto automaticamente per le operazioni eseguite su Unity Catalog e si consulta nella scheda **Lineage** (grafo) o nelle tabelle di sistema `system.access.table_lineage` e `column_lineage`. Con il **lineage esterno** si possono registrare anche sistemi fuori da Databricks (per esempio il database sorgente o lo strumento di BI che legge le tabelle gold), per avere la catena completa da sorgente a report.

Usi tipici:

- **analisi d'impatto**: prima di rinominare una colonna, vedi quali viste, dashboard e job la usano;
- **analisi della causa**: un numero sbagliato in dashboard si ricostruisce risalendo alle tabelle a monte.
