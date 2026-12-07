L'area **Data Storage and Operations** comprende progettazione, implementazione e supporto dei dati archiviati per massimizzarne il valore. È il lavoro dei **DBA** (*Database Administrator*): amministrazione della **tecnologia** dei database e amministrazione delle **operazioni** sui database.

## Tipi di DBA

- **Production DBA**: gestisce gli ambienti di produzione, backup, ripristino, prestazioni.
- **Application DBA**: segue i database di una o più applicazioni in tutti gli ambienti.
- **Procedural / Development DBA**: lavora su oggetti procedurali (stored procedure, trigger) e sugli ambienti di sviluppo.

## Concetti di database

- **ACID**: **Atomicità** (tutto o niente), **Coerenza** (*Consistency*), **Isolamento**, **Durabilità**. Tipico dei database relazionali.
- **BASE**: *Basically Available, Soft state, Eventual consistency*. Tipico di molti NoSQL distribuiti.
- **Teorema CAP** (Brewer): in un sistema distribuito non si possono garantire contemporaneamente **Consistency**, **Availability** e **Partition tolerance**; si scelgono al massimo due.
- **Architetture**: centralizzata, distribuita (federata o no), **cluster** (*shared disk* o *shared nothing*), virtualizzazione e cloud (DBaaS).
- **Modelli di dati**: relazionale, multidimensionale, colonnare, a documento, chiave-valore, a grafo, triple store, spaziale, temporale.

## Ambienti

Sviluppo, test (anche di integrazione, prestazioni, accettazione utente), **sandbox** sperimentali e **produzione**. Le modifiche passano tra gli ambienti con una gestione dei rilasci controllata.

## Attività principali

1. **Gestire la tecnologia** dei database: capire le caratteristiche, valutare e installare, gestire le licenze, monitorare.
2. **Gestire i database**:
   - comprendere i **requisiti** (disponibilità, prestazioni, volumi, crescita);
   - pianificare la **continuità operativa** (*business continuity*): **backup** (completo, incrementale, differenziale), **ripristino** e **disaster recovery**;
   - sviluppare le istanze, il **monitoraggio**, il **tuning** delle prestazioni;
   - gestire i **dataset di test** e le **migrazioni**.

## Livelli di servizio e disponibilità

Gli **SLA** (*Service Level Agreement*) definiscono disponibilità, tempi di risposta e di ripristino. Due misure chiave:

- **RTO** (*Recovery Time Objective*): il tempo massimo per tornare operativi dopo un incidente.
- **RPO** (*Recovery Point Objective*): la quantità massima di dati (in tempo) che si può perdere.

> Un RPO di 15 minuti richiede backup o repliche almeno ogni 15 minuti; un RTO di 1 ora richiede di poter ripristinare il servizio entro un'ora.

Fattori che riducono la disponibilità: interruzioni pianificate (manutenzione, aggiornamenti) e non pianificate (guasti hardware, errori umani, corruzione dei dati, problemi di sicurezza, disastri).

## Retention e archiviazione

I dati si spostano lungo **livelli di storage** (*tiered storage*) in base all'uso. L'**archiviazione** e la **purga** seguono le politiche di conservazione stabilite dalla governance e dal records management.

## Collaborazione

I DBA collaborano con architetti e modellatori (dal modello logico al fisico), con la sicurezza (permessi, crittografia) e con chi gestisce la qualità e i metadati operativi.
