Il **Data Warehousing** e la **Business Intelligence** (DW/BI) comprendono pianificazione, implementazione e controllo dei processi che forniscono dati per il supporto alle decisioni e permettono di analizzarli.

## Definizioni classiche

- **Bill Inmon**: il data warehouse è una raccolta di dati **orientata ai soggetti, integrata, non volatile e variabile nel tempo** a supporto delle decisioni. Il suo approccio è la **Corporate Information Factory (CIF)**: un EDW normalizzato (3NF) da cui derivano i data mart (*top-down*).
- **Ralph Kimball**: il DW è una copia dei dati transazionali strutturata per interrogazioni e analisi. Il suo approccio è il **Dimensional Data Warehouse** con la **bus matrix** e le **dimensioni conformi** (*conformed dimensions*), costruito per processi di business (*bottom-up*).

## Componenti di un ambiente DW/BI

- **Sistemi sorgente** e area di **staging**;
- **Operational Data Store (ODS)**: dati integrati, attuali o recenti, per l'operatività;
- **Enterprise Data Warehouse** e **data mart** (sottoinsiemi per un'area o un reparto);
- **cubi OLAP**: ROLAP, MOLAP, HOLAP; operazioni di *slice*, *dice*, *drill down/up*, *roll-up*, *pivot*;
- strumenti BI: report, dashboard, analisi self-service, analisi predittiva.

## Modello dimensionale

- **Tabella dei fatti**: misure numeriche a una granularità definita (*grain*). Tipi: transazione, snapshot periodico, snapshot accumulato.
- **Tabelle delle dimensioni**: contesto descrittivo (chi, cosa, dove, quando).
- **Slowly Changing Dimensions (SCD)**:
  - **Tipo 0**: nessuna modifica;
  - **Tipo 1**: sovrascrittura, nessuna storia;
  - **Tipo 2**: nuova riga per ogni modifica, storia completa (con chiave surrogata e date di validità);
  - **Tipo 3**: nuova colonna con il valore precedente (storia limitata);
  - **Tipo 4**: storia in una tabella separata; **Tipo 6**: combinazione 1+2+3.

## Caricamento

- **ETL** (*Extract, Transform, Load*) o **ELT** (trasformazione dopo il caricamento, nella piattaforma di destinazione).
- **Change Data Capture (CDC)** per caricare solo le modifiche.
- Caricamenti batch, micro-batch o in tempo reale.

## Attività principali

1. **Capire i requisiti**: obiettivi di business, domande analitiche, dati necessari.
2. **Definire e mantenere l'architettura** DW/BI.
3. **Sviluppare** il data warehouse e i data mart.
4. **Popolare** il warehouse (ETL, qualità, riconciliazione).
5. **Implementare il portafoglio BI**: report, analisi, cruscotti.
6. **Mantenere** i prodotti di dati: gestione delle release, monitoraggio, tuning.

## Fattori di successo

Il DMBOK insiste su: allineamento al business e **sponsor**, **roadmap** incrementale, coinvolgimento degli utenti, qualità dei dati, **metadati** e lignaggio visibili agli utenti, governance. Le metriche tipiche sono di uso (numero di utenti, query), di soddisfazione e di prestazioni (tempi di caricamento, disponibilità). Le **Sandbox** e i data lake integrano il DW per l'analisi esplorativa.
