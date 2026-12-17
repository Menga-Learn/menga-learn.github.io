import type { Module } from '../../types';
import { exercise, q } from '../helpers';

import l01 from './lessons/01-piattaforma.md?raw';
import l02 from './lessons/02-catalog-explorer.md?raw';
import l03 from './lessons/03-marketplace.md?raw';
import l04 from './lessons/04-dataset-certificati-tag.md?raw';
import l05 from './lessons/05-pulizia-sql.md?raw';
import l06 from './lessons/06-importare-dati.md?raw';
import l07 from './lessons/07-sql-warehouse-genie-code.md?raw';
import l08 from './lessons/08-federation-viste.md?raw';
import l09 from './lessons/09-aggregazioni-join.md?raw';
import l10 from './lessons/10-tabelle-time-travel.md?raw';
import l11 from './lessons/11-photon-query-profile.md?raw';
import l12 from './lessons/12-history-cache-ottimizzazione.md?raw';
import l13 from './lessons/13-dashboard.md?raw';
import l14 from './lessons/14-parametri-condivisione-alert.md?raw';
import l15 from './lessons/15-genie-space.md?raw';
import l16 from './lessons/16-genie-manutenzione.md?raw';
import l17 from './lessons/17-modellazione.md?raw';
import l18 from './lessons/18-sicurezza.md?raw';

import exComponenti from './exercises/componenti-piattaforma.md?raw';
import exPulizia from './exercises/pulizia-clienti.md?raw';
import exImport from './exercises/scegli-importazione.md?raw';
import exQuery from './exercises/query-vendite.md?raw';
import exCorreggi from './exercises/correggi-query.md?raw';
import exDashboard from './exercises/dashboard-direzione.md?raw';
import exGenie from './exercises/genie-vendite.md?raw';
import exStella from './exercises/modello-stella.md?raw';
import exPermessi from './exercises/permessi-analisti.md?raw';

const P = 'piattaforma';
const M = 'gestione';
const I = 'importazione';
const Q = 'query';
const A = 'analisi';
const D = 'dashboard';
const G = 'genie';
const S = 'modellazione';
const X = 'sicurezza';

export const modules: Module[] = [
  {
    id: 'daa-piattaforma',
    domainId: P,
    title: 'La Data Intelligence Platform',
    summary: 'I componenti della piattaforma, gli oggetti di Catalog Explorer e il Marketplace.',
    lessons: [
      {
        id: 'daa-componenti',
        title: 'I componenti della piattaforma',
        minutes: 8,
        body: l01,
        keyPoints: [
          'Delta Lake: formato di tabella con ACID e time travel.',
          'Unity Catalog: governance unificata, permessi e lineage.',
          'Databricks SQL: SQL editor, warehouse, dashboard, alert e Genie.',
          'Lakeflow per pipeline e job, Mosaic AI per modelli e agenti, Lakebase per carichi OLTP.',
        ],
        quickCheck: [
          q('qc-daa-comp-1', P,
            "Un'applicazione web deve aggiornare lo stato di singoli ordini centinaia di volte al secondo con bassa latenza. Quale componente è pensato per questo carico?",
            ['Un SQL warehouse serverless', 'Lakebase', 'Una materialized view', 'Databricks Marketplace'],
            1,
            "Un carico **OLTP** di scritture puntuali a bassa latenza è il caso d'uso di **Lakebase**, il database Postgres gestito. I SQL warehouse sono pensati per l'analisi (OLAP)."),
          q('qc-daa-comp-2', P,
            'Quale componente fornisce permessi centralizzati, lineage e audit su tabelle, viste e volumi?',
            ['Delta Lake', 'Photon', 'Unity Catalog', 'Lakeflow Jobs'],
            2,
            '**Unity Catalog** è il livello di governance della piattaforma. Delta Lake è il formato delle tabelle, Photon il motore di esecuzione.', 1),
        ],
      },
      {
        id: 'daa-catalog-explorer',
        title: 'Catalog Explorer: oggetti e lineage',
        minutes: 9,
        body: l02,
        keyPoints: [
          'Gerarchia metastore → catalog → schema → tabelle, viste, volumi, funzioni, modelli.',
          'Gestite: DROP elimina anche i dati; esterne: restano i file.',
          'Metric view: dimensioni e misure definite una volta, interrogate con MEASURE().',
          'Scheda Lineage per l\'analisi d\'impatto fino al livello di colonna.',
        ],
        quickCheck: [
          q('qc-daa-ce-1', P,
            'Prima di rinominare una colonna vuoi sapere quali dashboard e viste la usano. Dove guardi?',
            ['Nella scheda History della tabella', 'Nella scheda Lineage di Catalog Explorer', 'Nella query history del warehouse', 'Nei permessi della tabella'],
            1,
            'Il **lineage** mostra oggetti a monte e a valle (tabelle, viste, notebook, job, dashboard), anche a livello di **colonna**.', 1),
          q('qc-daa-ce-2', P,
            'Cosa succede ai file di dati quando esegui `DROP TABLE` su una tabella esterna?',
            ['Vengono eliminati subito', 'Restano nel percorso cloud: si eliminano solo i metadati', 'Vengono spostati nello storage gestito', 'Vengono eliminati dopo 7 giorni'],
            1,
            'Per una **tabella esterna** Unity Catalog rimuove solo la definizione: i file restano nella `LOCATION`. Per una tabella gestita vengono eliminati anche i dati.'),
        ],
      },
      {
        id: 'daa-marketplace',
        title: 'Databricks Marketplace',
        minutes: 6,
        body: l03,
        keyPoints: [
          'Mercato aperto di dataset, notebook, modelli e app.',
          'Basato su Delta Sharing: dati condivisi in tempo reale, senza copia.',
          'Il prodotto ottenuto compare come catalog in Unity Catalog.',
        ],
        quickCheck: [
          q('qc-daa-mkt-1', P,
            'Su quale protocollo si basa Databricks Marketplace per condividere i dati?',
            ['JDBC', 'Delta Sharing', 'Lakehouse Federation', 'COPY INTO'],
            1,
            'Il Marketplace usa **Delta Sharing**: i dati non vengono copiati e il consumer vede gli aggiornamenti del provider.', 1),
          q('qc-daa-mkt-2', P,
            'Dopo aver ottenuto un dataset gratuito dal Marketplace, dove lo trovi per interrogarlo in SQL?',
            ['In un file CSV scaricato nel tuo computer', 'Come catalog in Unity Catalog', 'Solo in un notebook di esempio', 'In un volume da importare con Auto Loader'],
            1,
            'Il prodotto compare come **catalog** condiviso in Unity Catalog, interrogabile subito con SQL e governato con i permessi.'),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-componenti-piattaforma', title: 'Il componente giusto per ogni esigenza', kind: 'scenario', difficulty: 1, minutes: 12, hints: ['Distingui carichi analitici (OLAP) e transazionali (OLTP).', 'Chiediti se serve governance, storage, compute o AI.', 'Una definizione unica di KPI ha un oggetto dedicato in Unity Catalog.'] }, exComponenti),
    ],
  },
  {
    id: 'daa-gestione',
    domainId: M,
    title: 'Gestire i dati',
    summary: 'Trovare i dataset certificati, usare tag governati e lineage, pulire le tabelle con SQL.',
    lessons: [
      {
        id: 'daa-certificati-tag',
        title: 'Dataset certificati, tag governati e lineage',
        minutes: 8,
        body: l04,
        keyPoints: [
          'Contrassegni di certificazione e deprecazione guidano verso i dati affidabili.',
          'Tag governati: chiavi e valori definiti a livello di account con una tag policy.',
          'BROWSE consente di vedere i metadati senza leggere i dati.',
          'Lineage esterno: include sistemi fuori da Databricks.',
        ],
        quickCheck: [
          q('qc-daa-tag-1', M,
            'Vuoi che il tag `classificazione` possa avere solo i valori `pubblico`, `interno` e `riservato`. Cosa usi?',
            ['Un commento sulla tabella', 'Un tag governato con una tag policy', 'Un vincolo CHECK', 'Una vista dinamica'],
            1,
            'I **tag governati** sono definiti a livello di account con i **valori ammessi** e le regole su chi può assegnarli.'),
          q('qc-daa-tag-2', M,
            'Quale istruzione assegna un tag a una colonna?',
            ['`ALTER TABLE t ALTER COLUMN email SET TAGS (\'pii\' = \'email\')`', '`GRANT TAG pii ON COLUMN email`', '`COMMENT ON COLUMN email IS \'pii\'`', '`ALTER TABLE t ADD TAG email`'],
            0,
            'I tag si assegnano con `SET TAGS`, su tabelle (`ALTER TABLE ... SET TAGS`) o colonne (`ALTER COLUMN ... SET TAGS`).'),
        ],
      },
      {
        id: 'daa-pulizia-sql',
        title: 'Pulire le tabelle con SQL',
        minutes: 9,
        body: l05,
        keyPoints: [
          'count(colonna) ignora i NULL, count(*) no.',
          'DELETE e UPDATE per correggere; CTAS per una copia pulita.',
          'coalesce, nullif, try_cast per i valori mancanti o non validi.',
          'QUALIFY con row_number() per deduplicare.',
        ],
        quickCheck: [
          q('qc-daa-pul-1', M,
            'La colonna `eta` è una stringa e contiene valori come `"n.d."`. Come la converti in intero senza far fallire la query?',
            ['`CAST(eta AS INT)`', '`try_cast(eta AS INT)`', '`int(eta)`', '`coalesce(eta, 0)`'],
            1,
            '`try_cast` restituisce **NULL** quando la conversione non è possibile, invece di generare un errore.'),
          q('qc-daa-pul-2', M,
            'La query `SELECT * FROM clienti WHERE paese <> \'IT\'` non restituisce i clienti con `paese` NULL. Perché?',
            ['È un difetto di Delta Lake', 'Il confronto con NULL dà NULL, che non è vero', 'I NULL vengono eliminati da VACUUM', 'Serve `ORDER BY`'],
            1,
            'Qualsiasi confronto con NULL restituisce **NULL** e il `WHERE` tiene solo le righe dove la condizione è vera. Si aggiunge `OR paese IS NULL`.'),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-pulizia-clienti', title: 'Pulisci la tabella dei clienti', kind: 'codice', language: 'sql', difficulty: 2, minutes: 20, hints: ['Conta prima i problemi, poi correggili.', 'try_cast evita errori sulle conversioni.', 'Per tenere la riga più recente usa row_number() con QUALIFY.'] }, exPulizia),
    ],
  },
  {
    id: 'daa-importazione',
    domainId: I,
    title: 'Importare i dati',
    summary: 'Upload dall\'interfaccia, storage cloud, Auto Loader, Lakeflow Connect, Delta Sharing e Marketplace.',
    lessons: [
      {
        id: 'daa-importare',
        title: 'Portare i dati in Databricks',
        minutes: 8,
        body: l06,
        keyPoints: [
          'Upload dall\'interfaccia per file occasionali: crea una tabella Delta gestita.',
          'Auto Loader per file che arrivano di continuo; COPY INTO idempotente per batch.',
          'Lakeflow Connect per applicazioni e database aziendali.',
          'Delta Sharing e Marketplace per dati di altre organizzazioni, senza copia.',
        ],
        quickCheck: [
          q('qc-daa-imp-1', I,
            'Un analista ha ricevuto un file CSV una tantum e vuole interrogarlo come tabella. Qual è il modo più semplice?',
            ['Configurare Auto Loader', 'Caricarlo con Add or upload data dall\'interfaccia', 'Creare un connettore Lakeflow Connect', 'Pubblicarlo sul Marketplace'],
            1,
            "L'**upload dall'interfaccia** mostra un'anteprima, deduce lo schema e crea una tabella Delta gestita in Unity Catalog.", 1),
          q('qc-daa-imp-2', I,
            'Quale privilegio serve, oltre a USE CATALOG e USE SCHEMA, per creare una tabella caricando un file?',
            ['SELECT sullo schema', 'CREATE TABLE sullo schema', 'MODIFY sul catalog', 'CAN MANAGE sul warehouse'],
            1,
            'Creare una tabella in uno schema richiede **CREATE TABLE** sullo schema.'),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-scegli-importazione', title: 'Scegli come importare sei fonti', kind: 'scenario', difficulty: 1, minutes: 12, hints: ['Quanto spesso arrivano i dati?', 'I dati sono file, un\'applicazione o un\'altra organizzazione?', 'Serve davvero copiarli?'] }, exImport),
    ],
  },
  {
    id: 'daa-query',
    domainId: Q,
    title: 'Eseguire query con Databricks SQL',
    summary: 'SQL warehouse, Genie Code, federation, viste, aggregazioni, join, tabelle e time travel.',
    lessons: [
      {
        id: 'daa-warehouse-genie-code',
        title: 'SQL warehouse e Genie Code',
        minutes: 8,
        body: l07,
        keyPoints: [
          'Il warehouse è il compute delle query SQL, dashboard, alert e Genie.',
          'Taglia più grande = singola query più veloce; più cluster = più utenti contemporanei.',
          'Serverless: avvio in secondi e auto stop.',
          'Genie Code genera, spiega e corregge le query rispettando i permessi.',
        ],
        quickCheck: [
          q('qc-daa-wh-1', Q,
            'Il lunedì mattina 60 analisti aprono le dashboard e le query restano in coda, anche se ognuna da sola è veloce. Cosa modifichi nel warehouse?',
            ['La taglia (cluster size)', 'Il numero massimo di cluster (scaling)', 'L\'auto stop', 'Disattivi Photon'],
            1,
            "La coda dipende dalla **concorrenza**: aumentare il **massimo dei cluster** consente di servire più query in parallelo. La taglia accelera la singola query."),
          q('qc-daa-wh-2', Q,
            'Una query nel SQL editor fallisce con un errore poco chiaro. Quale funzione di Genie Code ti aiuta?',
            ['Diagnose error / `/fix`', 'Query Profile', 'Predictive Optimization', 'Auto stop'],
            0,
            "Genie Code (già Databricks Assistant) può **diagnosticare e correggere** l'errore proponendo una query modificata.", 1),
        ],
      },
      {
        id: 'daa-federation-viste',
        title: 'Federation, materialized view e viste dinamiche',
        minutes: 10,
        body: l08,
        keyPoints: [
          'Lakehouse Federation: connection + foreign catalog, nessuna copia.',
          'Materialized view: risultato precalcolato e aggiornato.',
          'Streaming table: elabora in modo incrementale i dati append-only.',
          'Vista dinamica: mostra dati diversi in base all\'utente.',
        ],
        quickCheck: [
          q('qc-daa-fed-1', Q,
            'Vuoi unire una tabella Delta con una tabella di un database PostgreSQL senza importarla. Cosa serve?',
            ['Una streaming table', 'Una connection e un foreign catalog (Lakehouse Federation)', 'Delta Sharing', 'Un volume'],
            1,
            'Con **Lakehouse Federation** il database esterno compare come **foreign catalog** e le sue tabelle si uniscono alle tabelle Delta in una normale query.'),
          q('qc-daa-fed-2', Q,
            'Una dashboard legge spesso un\'aggregazione costosa su miliardi di righe che cambiano una volta all\'ora. Quale oggetto conviene?',
            ['Una vista', 'Una vista dinamica', 'Una materialized view con aggiornamento pianificato', 'Una tabella esterna'],
            2,
            'La **materialized view** salva il risultato e lo aggiorna con la pianificazione: le letture della dashboard non ricalcolano l\'aggregazione.'),
        ],
      },
      {
        id: 'daa-aggregazioni-join',
        title: 'Aggregazioni, join e operazioni di insieme',
        minutes: 11,
        body: l09,
        keyPoints: [
          'WHERE filtra righe, HAVING filtra gruppi.',
          'approx_count_distinct è una stima veloce dei valori distinti.',
          'LEFT ANTI JOIN trova le righe senza corrispondenza.',
          'UNION elimina i duplicati, UNION ALL li mantiene.',
        ],
        quickCheck: [
          q('qc-daa-join-1', Q,
            'Quale join restituisce i clienti che non hanno nessun ordine?',
            ['`clienti INNER JOIN ordini`', '`clienti LEFT SEMI JOIN ordini`', '`clienti LEFT ANTI JOIN ordini`', '`clienti CROSS JOIN ordini`'],
            2,
            "Il **LEFT ANTI JOIN** tiene le righe di sinistra **senza** corrispondenza a destra. Il semi join fa l'opposto."),
          q('qc-daa-join-2', Q,
            'Unisci due elenchi di vendite di negozi diversi e vuoi conservare tutte le righe, anche identiche. Quale operatore usi?',
            ['UNION', 'UNION ALL', 'INTERSECT', 'EXCEPT'],
            1,
            '`UNION ALL` mantiene i duplicati (ed è più veloce); `UNION` li eliminerebbe.', 1),
        ],
      },
      {
        id: 'daa-tabelle-time-travel',
        title: 'Tabelle gestite ed esterne e time travel',
        minutes: 9,
        body: l10,
        keyPoints: [
          'CTAS per creare tabelle da query; LOCATION per le esterne.',
          'read_files per leggere CSV, JSON e Parquet in SQL.',
          'VERSION AS OF e TIMESTAMP AS OF leggono il passato.',
          'RESTORE riporta la tabella indietro; VACUUM limita il time travel.',
        ],
        quickCheck: [
          q('qc-daa-tt-1', Q,
            'Vuoi confrontare i dati di oggi con quelli di ieri alle 8:00 senza modificare la tabella. Cosa usi?',
            ['`RESTORE TABLE t TO TIMESTAMP AS OF ...`', '`SELECT * FROM t TIMESTAMP AS OF \'...\'`', '`VACUUM t`', '`DESCRIBE DETAIL t`'],
            1,
            '`TIMESTAMP AS OF` in una `SELECT` **legge** una versione passata. `RESTORE` invece cambierebbe la tabella.'),
          q('qc-daa-tt-2', Q,
            'Quale funzione SQL legge una cartella di file Parquet di un volume deducendone lo schema?',
            ['`read_files()`', '`table_changes()`', '`input_file_name()`', '`from_json()`'],
            0,
            '`read_files(percorso, format => ...)` legge file CSV, JSON, Parquet e altri formati e può essere usata in una CTAS.'),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-query-vendite', title: 'Analisi delle vendite in SQL', kind: 'codice', language: 'sql', difficulty: 2, minutes: 25, hints: ['Un ordine senza reso non deve sparire dal totale.', 'Il filtro su un aggregato va in HAVING.', 'Per i primi N per gruppo usa una funzione finestra.'] }, exQuery),
    ],
  },
  {
    id: 'daa-analisi',
    domainId: A,
    title: 'Analizzare le query',
    summary: 'Photon, query history, Query profile, audit Delta, cache, Predictive Optimization e correzione delle query.',
    lessons: [
      {
        id: 'daa-photon-profile',
        title: 'Photon e Query profile',
        minutes: 9,
        body: l11,
        keyPoints: [
          'Photon: motore vettorizzato in C++, attivo di default nei SQL warehouse.',
          'Accelera scansioni, join, aggregazioni e scritture su Delta e Parquet.',
          'Query history e system.query.history per trovare le query lente.',
          'Query profile: tempo, righe e spill per ogni operatore.',
        ],
        quickCheck: [
          q('qc-daa-ph-1', A,
            'Quale parte di una query beneficia meno di Photon?',
            ['Un join tra due tabelle Delta', 'Un\'aggregazione con GROUP BY', 'Una UDF Python che elabora una riga alla volta', 'Una scansione con filtro di una tabella Parquet'],
            2,
            'Photon accelera gli operatori SQL e DataFrame nativi. Le **UDF Python** riga per riga non passano dal motore vettorizzato.'),
          q('qc-daa-ph-2', A,
            'Nel Query profile un operatore di scansione legge quasi tutti i file della tabella per restituire 100 righe filtrate per data. Qual è il rimedio più indicato?',
            ['Aumentare l\'auto stop', 'Applicare il liquid clustering sulla colonna della data', 'Usare UNION ALL', 'Disattivare la cache'],
            1,
            'Con il **liquid clustering** sulla colonna filtrata le query possono **saltare i file** che non contengono le date richieste.'),
        ],
      },
      {
        id: 'daa-history-cache',
        title: 'Audit Delta, cache e ottimizzazione',
        minutes: 11,
        body: l12,
        keyPoints: [
          'DESCRIBE HISTORY: chi, cosa e quando per ogni versione.',
          'Cache dei risultati: invalidata quando i dati cambiano.',
          'Predictive Optimization: OPTIMIZE, VACUUM e statistiche automatiche sulle tabelle gestite.',
          'CLUSTER BY AUTO sceglie le chiavi in base alle query.',
        ],
        quickCheck: [
          q('qc-daa-hc-1', A,
            'Rieseguendo la stessa query su dati invariati il risultato arriva in pochi millisecondi. Perché?',
            ['Photon salta l\'esecuzione', 'Il warehouse usa la cache dei risultati', 'La tabella è una vista dinamica', 'Predictive Optimization ha precalcolato la query'],
            1,
            'La **cache dei risultati** restituisce subito il risultato di una query identica se le tabelle **non sono cambiate**.', 1),
          q('qc-daa-hc-2', A,
            'Un filtro su una colonna della tabella di destra di un LEFT JOIN è nel WHERE e fa sparire righe. Come correggi?',
            ['Usi RIGHT JOIN', 'Sposti la condizione nella clausola ON', 'Aggiungi DISTINCT', 'Usi UNION'],
            1,
            'Nel `WHERE` la condizione scarta le righe senza corrispondenza (colonne NULL), trasformando il left join in un inner join. Nella **ON** il join resta esterno.'),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-correggi-query', title: 'Correggi la query della dashboard', kind: 'codice', language: 'sql', difficulty: 3, minutes: 25, hints: ['Quante righe ha la tabella dei prezzi per ogni prodotto?', 'Cosa succede a un filtro sulla destra di un LEFT JOIN messo nel WHERE?', 'Un confronto con NULL non è mai vero.'] }, exCorreggi),
    ],
  },
  {
    id: 'daa-dashboard',
    domainId: D,
    title: 'Dashboard e visualizzazioni',
    summary: 'Dashboard AI/BI con più pagine e dataset, scelta dei grafici, parametri, condivisione, pianificazioni e alert.',
    lessons: [
      {
        id: 'daa-dashboard-aibi',
        title: 'Costruire dashboard AI/BI',
        minutes: 9,
        body: l13,
        keyPoints: [
          'Dataset (tabelle o query) separati dalla tela con pagine e widget.',
          'Widget: visualizzazioni, testo, immagini e filtri.',
          'Visualizzazioni anche nel SQL editor e nei notebook.',
          'Linee per il tempo, barre per le categorie, dispersione per le relazioni.',
        ],
        quickCheck: [
          q('qc-daa-dash-1', D,
            'Quale visualizzazione mostra meglio la relazione tra sconto applicato e margine per 300 prodotti?',
            ['Torta', 'Dispersione (scatter)', 'Contatore', 'Linee'],
            1,
            'Il grafico a **dispersione** mostra la relazione tra due misure numeriche, un punto per prodotto.', 1),
          q('qc-daa-dash-2', D,
            'Vuoi aggiungere in una dashboard il logo aziendale e una nota sulle fonti dei dati. Quali widget usi?',
            ['Un widget immagine e un widget di testo', 'Due tabelle', 'Un filtro e un contatore', 'Non è possibile nelle dashboard AI/BI'],
            0,
            'Le dashboard AI/BI supportano widget di **immagine** e di **testo** (Markdown) oltre alle visualizzazioni e ai filtri.', 1),
        ],
      },
      {
        id: 'daa-parametri-alert',
        title: 'Parametri, condivisione, pianificazioni e alert',
        minutes: 10,
        body: l14,
        keyPoints: [
          'Parametri con nome `:nome` nelle query e nei dataset.',
          'Credenziali incorporate: i lettori vedono i dati con i permessi del publisher.',
          'Schedule con iscritti per aggiornamento e PDF via email.',
          'Alert: query, condizione con soglia, pianificazione e destinazione.',
        ],
        quickCheck: [
          q('qc-daa-par-1', D,
            'Pubblichi una dashboard e vuoi che ogni lettore veda solo le righe consentite dal row filter della tabella. Come la pubblichi?',
            ['Con credenziali incorporate', 'Senza credenziali incorporate', 'Come file PDF', 'Con permesso CAN MANAGE a tutti'],
            1,
            'Senza credenziali incorporate ogni lettore interroga i dati con **i propri permessi**, quindi il row filter si applica a lui.'),
          q('qc-daa-par-2', D,
            'Quale sintassi definisce un parametro in una query di Databricks SQL?',
            ['`$regione`', '`:regione`', '`@@regione`', '`#regione`'],
            1,
            'Databricks SQL usa i **marcatori con nome** `:nome`; nell\'editor compare un campo per inserirne il valore.', 1),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-dashboard-direzione', title: 'Progetta la dashboard della direzione', kind: 'scenario', difficulty: 2, minutes: 25, hints: ['Per ogni informazione chiediti: tempo, confronto, composizione o relazione?', 'Il row filter si applica solo se il lettore usa le proprie credenziali.', 'Pianificazione e alert sono due funzioni diverse.'] }, exDashboard),
    ],
  },
  {
    id: 'daa-genie',
    domainId: G,
    title: 'Genie space (AI/BI Genie)',
    summary: 'Creare, condividere e migliorare Genie space con istruzioni, trusted asset, monitoraggio e benchmark.',
    lessons: [
      {
        id: 'daa-genie-crea',
        title: 'Creare un Genie space',
        minutes: 9,
        body: l15,
        keyPoints: [
          'Genie traduce domande in linguaggio naturale in SQL eseguito su un warehouse.',
          'Componenti: dati, warehouse, istruzioni, query di esempio, funzioni, domande di esempio.',
          'Trusted asset: query parametriche e funzioni SQL, risposte segnate come Trusted.',
          'Pochi dati gold ben commentati danno risposte migliori.',
        ],
        quickCheck: [
          q('qc-daa-gen-1', G,
            'Gli utenti chiedono spesso il "margine netto" e Genie lo calcola ogni volta in modo diverso. Qual è la soluzione più affidabile?',
            ['Aggiungere più tabelle allo spazio', 'Creare un trusted asset (funzione SQL o query parametrica) per il margine netto', 'Usare un warehouse più grande', 'Disattivare le domande di esempio'],
            1,
            'Un **trusted asset** fissa la logica verificata: le risposte che lo usano sono segnate come **Trusted**.'),
          q('qc-daa-gen-2', G,
            'Su quale compute esegue Genie le query che genera?',
            ['Su un SQL warehouse', 'Su un cluster all-purpose dell\'utente', 'Su Lakebase', 'Nel browser dell\'utente'],
            0,
            'Ogni Genie space è associato a un **SQL warehouse** (serverless o pro) che esegue le query generate.', 1),
        ],
      },
      {
        id: 'daa-genie-manutenzione',
        title: 'Condividere e migliorare Genie',
        minutes: 8,
        body: l16,
        keyPoints: [
          'Servono permesso sullo spazio, SELECT sui dati e CAN USE sul warehouse.',
          'Condivisione con link, embed, API e app per Teams o Slack.',
          'Monitoring per domande e feedback; benchmark per misurare l\'accuratezza.',
          'Correggi la causa: istruzioni, esempi, commenti in Unity Catalog.',
        ],
        quickCheck: [
          q('qc-daa-genm-1', G,
            'Come misuri in modo ripetibile se una modifica alle istruzioni migliora l\'accuratezza di Genie?',
            ['Contando i pollici in su della settimana', 'Eseguendo i benchmark prima e dopo la modifica', 'Guardando la query history', 'Aumentando la taglia del warehouse'],
            1,
            'I **benchmark** sono domande con la SQL attesa: eseguiti prima e dopo, danno una misura confrontabile di accuratezza.'),
          q('qc-daa-genm-2', G,
            'Un utente vede il Genie space ma ogni domanda restituisce un errore di permessi sulle tabelle. Cosa manca probabilmente?',
            ['CAN MANAGE sullo spazio', 'SELECT sulle tabelle (con USE CATALOG e USE SCHEMA)', 'Un benchmark', 'Le domande di esempio'],
            1,
            'Le query di Genie girano con le **credenziali dell\'utente**: servono i privilegi sui dati, non basta il permesso sullo spazio.'),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-genie-vendite', title: 'Sistema il Genie space delle vendite', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Quali tabelle servono davvero?', 'Un termine aziendale va spiegato o codificato in un trusted asset.', 'Gli errori di permessi riguardano i dati o il warehouse.'] }, exGenie),
    ],
  },
  {
    id: 'daa-modellazione',
    domainId: S,
    title: 'Modellazione dei dati',
    summary: 'Schemi a stella, a fiocco di neve e Data Vault, e il loro posto nell\'architettura medallion.',
    lessons: [
      {
        id: 'daa-modelli',
        title: 'Stella, fiocco di neve e Data Vault',
        minutes: 9,
        body: l17,
        keyPoints: [
          'Stella: fatti al centro, dimensioni denormalizzate, pochi join.',
          'Fiocco di neve: dimensioni normalizzate, più join.',
          'Data Vault: hub, link e satellite per integrare molte sorgenti.',
          'Data Vault di solito in silver, stelle in gold.',
        ],
        quickCheck: [
          q('qc-daa-mod-1', S,
            'In un Data Vault, dove si conservano gli attributi descrittivi di un cliente con la loro storia?',
            ['Negli hub', 'Nei link', 'Nei satelliti', 'Nella tabella dei fatti'],
            2,
            'I **satelliti** contengono gli attributi descrittivi e le loro variazioni nel tempo; gli hub le chiavi di business, i link le relazioni.'),
          q('qc-daa-mod-2', S,
            'In quale strato medallion si trovano tipicamente gli schemi a stella per la BI?',
            ['Bronze', 'Silver', 'Gold', 'Landing'],
            2,
            'Le **stelle** sono modelli pronti per il consumo: stanno nello strato **gold**.', 1),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-modello-stella', title: 'Una stella per il noleggio biciclette', kind: 'codice', language: 'sql', difficulty: 2, minutes: 25, hints: ['Decidi prima la grana della tabella dei fatti.', 'Le dimensioni di una stella uniscono le tabelle normalizzate.', 'La durata si calcola dai timestamp di inizio e fine.'] }, exStella),
    ],
  },
  {
    id: 'daa-sicurezza',
    domainId: X,
    title: 'Proteggere i dati',
    summary: 'Privilegi di Unity Catalog, nome a tre livelli, proprietà degli oggetti, condivisione e protezione delle PII.',
    lessons: [
      {
        id: 'daa-privilegi-pii',
        title: 'Privilegi, proprietà e dati personali',
        minutes: 10,
        body: l18,
        keyPoints: [
          'Per leggere servono USE CATALOG, USE SCHEMA e SELECT.',
          'I privilegi si ereditano verso il basso; non esiste DENY.',
          'Proprietà degli oggetti di produzione a gruppi, non a persone.',
          'PII: tag, maschere, filtri di riga, viste dinamiche e audit.',
        ],
        quickCheck: [
          q('qc-daa-sec-1', X,
            'Un analista ha SELECT sulla tabella `prod.vendite.ordini` ma riceve un errore di permessi. Cosa può mancare? (Seleziona 2 risposte.)',
            ['USE CATALOG su `prod`', 'USE SCHEMA su `prod.vendite`', 'MODIFY sulla tabella', 'La proprietà della tabella'],
            [0, 1],
            'Oltre a `SELECT` servono **USE CATALOG** sul catalog e **USE SCHEMA** sullo schema che contengono la tabella.'),
          q('qc-daa-sec-2', X,
            'Come condividi una tabella con un\'altra azienda che usa un proprio account Databricks, senza copiarla?',
            ['Con GRANT SELECT al loro utente', 'Con Delta Sharing (share e recipient)', 'Esportando un CSV', 'Con una tabella esterna'],
            1,
            '**Delta Sharing** condivide dati tra organizzazioni e metastore diversi senza copia.', 1),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'daa-permessi-analisti', title: 'Permessi per il team marketing', kind: 'codice', language: 'sql', difficulty: 2, minutes: 20, hints: ['I privilegi su uno schema valgono anche per le tabelle future.', 'Scoprire un oggetto non vuol dire leggerne i dati.', 'Per un\'altra organizzazione serve un meccanismo di condivisione.'] }, exPermessi),
    ],
  },
];
