I **dati di riferimento** e i **dati master** sono dati condivisi tra molti processi e sistemi. Gestirli in modo centralizzato riduce i costi, i rischi e le incoerenze.

## Definizioni

- **Dati di riferimento** (*Reference Data*): servono a **classificare o categorizzare** altri dati. Cambiano lentamente e hanno pochi valori: codici paese (ISO 3166), valute (ISO 4217), unità di misura, stati di un ordine, codici ATECO.
- **Dati master** (*Master Data*): rappresentano le **entità di business** principali, con identificativi e attributi: clienti, prodotti, fornitori, dipendenti, sedi, conti.
- **Dati transazionali**: registrano eventi (ordini, pagamenti) e fanno riferimento ai master e ai dati di riferimento.

> Lo stato civile "Coniugato" è un dato di riferimento; la cliente Maria Rossi è un dato master; l'ordine 1234 di Maria Rossi è un dato transazionale.

## Strutture dei dati di riferimento

- **Liste** semplici di codici e descrizioni;
- **liste con riferimenti incrociati** (*cross-reference*): mappano codici di sistemi diversi;
- **tassonomie**: classificazioni gerarchiche;
- **ontologie**: rappresentano concetti e relazioni più ricche.

I dati di riferimento possono essere **interni** o **esterni** (definiti da enti come ISO), e vanno gestiti con **controllo delle versioni** e processi di richiesta di modifica.

## Master Data Management (MDM)

L'MDM controlla i valori e gli identificativi dei dati master per garantire un uso coerente tra i sistemi, creando una **"golden record"**, la versione migliore (*best version of the truth*) di ogni entità.

Fasi principali:

1. **Modello dei dati master** e individuazione delle fonti (*system of record* e *trusted sources*).
2. **Acquisizione** e **standardizzazione**.
3. **Risoluzione delle entità** (*entity resolution*): **matching** (trovare record che rappresentano la stessa entità) e **identity resolution**.
4. **Consolidamento** (*merge* o *survivorship*): regole su quale valore sopravvive.
5. **Distribuzione** ai sistemi consumatori e gestione delle modifiche.

### Errori nel matching

- **Falso positivo**: due entità diverse vengono unite. Errore grave, difficile da annullare.
- **Falso negativo**: la stessa entità resta in due record.
- Regole di match: **deterministiche** (corrispondenza esatta di chiavi) o **probabilistiche** (punteggi di somiglianza), con soglie di *match*, *possible match* (revisione umana) e *non-match*.

## Architetture degli hub (stili di implementazione)

| Stile | Come funziona |
| --- | --- |
| **Registry** | L'hub contiene solo gli identificativi e i link ai record nelle fonti; i dati restano nei sistemi d'origine |
| **Transaction Hub** | L'hub è il sistema in cui i dati master si creano e si mantengono; le fonti si aggiornano dall'hub |
| **Consolidated** (ibrido) | Copia dei dati in un hub di sola lettura usato per riferimento; le fonti restano autorevoli |

Il **Party Master Data** (persone e organizzazioni: clienti, fornitori, dipendenti) è il caso più comune e complesso, con gerarchie e relazioni. Altri domini: prodotti (PIM), finanziari, di localizzazione, di settore.

## Governance

L'MDM è prima di tutto un tema di **governance**: servono steward per ogni dominio, regole di matching e sopravvivenza approvate, processi per gestire le richieste di modifica e metriche (duplicati, completezza, tempi di propagazione).
