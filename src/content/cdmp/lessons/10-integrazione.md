L'**integrazione e interoperabilità dei dati** (*Data Integration and Interoperability*, DII) descrive i processi per spostare e consolidare i dati dentro e tra archivi, applicazioni e organizzazioni.

- **Integrazione**: consolida i dati in forme coerenti, fisiche o virtuali.
- **Interoperabilità**: la capacità di più sistemi di comunicare e scambiarsi dati.

## Concetti chiave

### ETL ed ELT

- **Extract**: selezionare ed estrarre i dati dalle fonti, spesso in un'area di staging.
- **Transform**: rendere i dati compatibili con la destinazione: conversione di formato, cambio di struttura, conversione semantica, deduplicazione, riordinamento.
- **Load**: caricare nella destinazione.
- **ELT**: le trasformazioni avvengono dopo il caricamento, nella destinazione (tipico dei data lake e del cloud).

### Latenza

| Tipo | Caratteristiche |
| --- | --- |
| **Batch** | Gruppi di dati a intervalli; latenza alta; anche micro-batch |
| **Change Data Capture** | Si rilevano e trasmettono solo le modifiche (flag, timestamp, log del database) |
| **Near real-time / event-driven** | Elaborazione a piccoli volumi su eventi, con code di messaggi |
| **Asincrona** | Il mittente non attende la risposta del destinatario |
| **Sincrona** | Il mittente attende la conferma prima di proseguire |
| **Real-time / streaming** | Flusso continuo di eventi |

### Replica e archiviazione

La **replica** mantiene copie aggiornate di dati in più posizioni. L'**archiviazione** sposta i dati poco usati su supporti meno costosi.

### Formati di scambio e modello canonico

Un **formato di scambio** (*exchange format*) comune (XML, JSON, EDI) e un **modello canonico** riducono il numero di traduzioni necessarie tra sistemi.

## Modelli di interazione

- **Point-to-point**: ogni sistema scambia direttamente con gli altri. Semplice all'inizio, ma con *n* sistemi le interfacce crescono fino a n(n-1)/2.
- **Hub-and-spoke**: un hub centrale (ad esempio un data warehouse, un ESB o un MDM hub) riceve e distribuisce i dati; riduce le interfacce.
- **Publish and subscribe**: chi produce pubblica, chi è interessato si iscrive.

## Architetture

- **Enterprise Application Integration (EAI)**: moduli software che comunicano tramite API.
- **Enterprise Service Bus (ESB)**: middleware che fa da intermediario con messaggi asincroni.
- **Service-Oriented Architecture (SOA)**: funzioni esposte come servizi ben definiti (web service, REST).
- **Complex Event Processing (CEP)**: combina eventi da più fonti per individuare schemi e reagire.
- **Federazione e virtualizzazione dei dati**: accesso a dati distribuiti come se fossero in un'unica sorgente, senza copiarli.
- **Data-as-a-Service (DaaS)** e integrazione cloud (iPaaS).

## Attività principali

1. **Pianificare e analizzare**: requisiti, scoperta e profilazione dei dati, lignaggio, metadati.
2. **Progettare le soluzioni**: architettura, modelli e strutture dati, mapping sorgente-destinazione (*source-to-target mapping*), orchestrazione dei flussi.
3. **Sviluppare** i servizi e i flussi, con modelli di dati e regole di trasformazione.
4. **Implementare e monitorare**: esecuzione, gestione degli errori, SLA.

Il **mapping sorgente-destinazione** è uno dei deliverable più importanti: documenta per ogni campo di destinazione la sorgente e le regole di trasformazione. I metadati delle integrazioni alimentano il **lignaggio**.
