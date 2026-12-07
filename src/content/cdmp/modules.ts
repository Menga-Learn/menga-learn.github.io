import type { Module } from '../../types';
import { exercise, q } from '../helpers';

import l01 from './lessons/01-framework-dama.md?raw';
import l02 from './lessons/02-etica-bigdata-maturita.md?raw';
import l03 from './lessons/03-governance.md?raw';
import l04 from './lessons/04-modellazione.md?raw';
import l05 from './lessons/05-qualita.md?raw';
import l06 from './lessons/06-metadati.md?raw';
import l07 from './lessons/07-master-reference.md?raw';
import l08 from './lessons/08-dw-bi.md?raw';
import l09 from './lessons/09-architettura.md?raw';
import l10 from './lessons/10-integrazione.md?raw';
import l11 from './lessons/11-sicurezza.md?raw';
import l12 from './lessons/12-documenti.md?raw';
import l13 from './lessons/13-storage-operations.md?raw';

import exAree from './exercises/classifica-aree.md?raw';
import exEtica from './exercises/rischio-etico.md?raw';
import exGovernance from './exercises/avvio-governance.md?raw';
import exNormalizzare from './exercises/normalizzare-ordini.md?raw';
import exQualita from './exercises/piano-qualita.md?raw';
import exMetadati from './exercises/catalogo-metadati.md?raw';
import exMdm from './exercises/mdm-clienti.md?raw';
import exScd from './exercises/scd-agenti.md?raw';
import exCrud from './exercises/matrice-crud.md?raw';
import exHub from './exercises/integrazione-hub.md?raw';
import exSicurezza from './exercises/classificazione-sicurezza.md?raw';
import exRetention from './exercises/retention-contratti.md?raw';
import exContinuita from './exercises/continuita-db.md?raw';

const F = 'fondamenti';
const G = 'governance';
const MOD = 'modellazione';
const Q = 'qualita';
const MD = 'metadati';
const RM = 'master';
const DW = 'dwbi';
const A = 'architettura';
const I = 'integrazione';
const S = 'sicurezza';
const D = 'documenti';
const O = 'storage';

export const modules: Module[] = [
  {
    id: 'fondamenti-dmbok',
    domainId: F,
    title: 'Il framework DAMA e il processo di data management',
    summary: 'Ruota DAMA, esagono dei fattori ambientali, strategia, organizzazione, etica, big data e valutazione della maturità.',
    lessons: [
      {
        id: 'framework-dama',
        title: 'La ruota DAMA e i principi del data management',
        minutes: 10,
        body: l01,
        keyPoints: [
          'La Data Governance è al centro della ruota DAMA, circondata da 10 aree di conoscenza.',
          "L'esagono dei fattori ambientali: obiettivi e principi, attività, deliverable, ruoli, tecniche, strumenti, organizzazione e cultura.",
          'I dati sono un asset: non si consumano con l\'uso e il loro valore dipende dal contesto.',
          'Il deliverable tipico della strategia è un charter con ambito e roadmap.',
        ],
        quickCheck: [
          q(
            'qc-fw-1',
            F,
            "Quale funzione si trova al **centro** della ruota DAMA?",
            ['Data Quality', 'Data Governance', 'Data Architecture', 'Metadata Management'],
            1,
            'Nella ruota DAMA la **Data Governance** è al centro perché garantisce coerenza e controllo su tutte le altre aree di conoscenza.',
            1,
          ),
          q(
            'qc-fw-2',
            F,
            "Quali elementi fanno parte dell'**esagono dei fattori ambientali** del DMBOK? (Seleziona 2 risposte.)",
            ['Tecniche', 'Budget', 'Deliverable', 'Fornitori esterni'],
            [0, 2],
            "L'esagono comprende obiettivi e principi, attività, **deliverable**, ruoli e responsabilità, **tecniche**, strumenti e organizzazione e cultura. Budget e fornitori non ne fanno parte.",
          ),
        ],
      },
      {
        id: 'etica-bigdata-maturita',
        title: 'Etica, big data e valutazione della maturità',
        minutes: 10,
        body: l02,
        keyPoints: [
          'Belmont: rispetto per le persone, beneficenza, giustizia.',
          'Un data lake senza governance e metadati diventa una data swamp.',
          'La DMMA usa livelli da 0 (nessuna capacità) a 5 (ottimizzato) e porta a una roadmap.',
          'Kotter descrive otto fasi per guidare il cambiamento.',
        ],
        quickCheck: [
          q(
            'qc-etica-1',
            F,
            'Qual è lo scopo principale di una valutazione della maturità del data management (DMMA)?',
            [
              'Certificare il personale',
              "Capire lo stato attuale delle capacità e definire una roadmap di miglioramento",
              'Scegliere lo strumento di data quality',
              'Calcolare il valore economico dei dati',
            ],
            1,
            'La **DMMA** valuta le capacità rispetto a una scala di livelli per individuare punti forti e deboli e costruire una **roadmap** di miglioramento.',
            1,
          ),
          q(
            'qc-etica-2',
            F,
            'Che cosa significa **schema on read**?',
            [
              'La struttura dei dati viene definita prima di caricarli',
              'La struttura viene applicata quando i dati si leggono',
              'Lo schema è memorizzato nel catalogo dei metadati',
              'Solo gli utenti autorizzati possono leggere lo schema',
            ],
            1,
            'Con **schema on read**, tipico dei data lake, i dati si conservano nel formato originale e la struttura si applica al momento della lettura.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'classifica-aree', title: 'A quale area di conoscenza appartiene?', kind: 'scenario', difficulty: 1, minutes: 15, hints: ['Pensa alla ruota DAMA: ogni attività ha un\'area principale.', 'La governance attraversa tutte le aree.', 'Retention e records sono gestione dei documenti.'] }, exAree),
      exercise({ id: 'rischio-etico', title: 'Valuta i rischi etici di un modello di scoring', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['I dati raccolti per uno scopo si possono riusare per un altro?', 'Alcune variabili fanno da proxy di caratteristiche protette.', 'Ricorda i tre principi del Belmont Report.'] }, exEtica),
    ],
  },
  {
    id: 'data-governance',
    domainId: G,
    title: 'Data Governance',
    summary: 'Autorità e controllo sui dati: organi, steward, modelli operativi, politiche, glossario, gestione delle questioni e metriche.',
    lessons: [
      {
        id: 'governance',
        title: 'Data Governance e stewardship',
        minutes: 11,
        body: l03,
        keyPoints: [
          'La governance assicura (oversight), il data management esegue (execution).',
          'Council approva, DGO coordina, steward gestiscono i dati per conto dell\'organizzazione.',
          'Modelli operativi: centralizzato, replicato, federato.',
          'Le questioni salgono di livello: steward → DGO → council.',
        ],
        quickCheck: [
          q(
            'qc-gov-1',
            G,
            'Secondo il DMBOK, qual è la differenza tra Data Governance e data management?',
            [
              'Sono sinonimi',
              'La governance assicura che i dati siano gestiti; il data management li gestisce',
              'La governance è compito dell\'IT, il data management del business',
              'Il data management definisce le politiche, la governance le esegue',
            ],
            1,
            'La governance è la funzione di **supervisione** (*oversight*): definisce politiche e verifica che siano rispettate. Il data management **esegue** le attività.',
            1,
          ),
          q(
            'qc-gov-2',
            G,
            'Un\'organizzazione ha unità di business autonome ma vuole standard comuni coordinati da un ufficio centrale. Quale modello operativo di governance è più adatto?',
            ['Centralizzato', 'Replicato', 'Federato', 'Decentralizzato senza coordinamento'],
            2,
            'Nel modello **federato** un\'organizzazione centrale coordina più unità che mantengono una parte di autonomia.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'avvio-governance', title: 'Avvia un programma di governance', kind: 'scenario', difficulty: 2, minutes: 25, hints: ['Divisioni autonome ma regole comuni: quale modello?', 'Chi approva e chi coordina?', 'Le definizioni in conflitto sono questioni da gestire con escalation.'] }, exGovernance),
    ],
  },
  {
    id: 'modellazione-dati',
    domainId: MOD,
    title: 'Modellazione e progettazione dei dati',
    summary: 'Modelli concettuali, logici e fisici, entità, attributi, relazioni e chiavi, schemi di modellazione e normalizzazione.',
    lessons: [
      {
        id: 'modellazione',
        title: 'Modelli, chiavi e normalizzazione',
        minutes: 12,
        body: l04,
        keyPoints: [
          'Concettuale per il business, logico indipendente dalla tecnologia, fisico per una tecnologia specifica.',
          'La chiave surrogata non ha significato di business ed è generata dal sistema.',
          '2NF elimina le dipendenze parziali, 3NF quelle transitive.',
          'La denormalizzazione aggiunge ridondanza controllata per le prestazioni.',
        ],
        quickCheck: [
          q(
            'qc-mod-1',
            MOD,
            'Quale livello di modello include tipi di dati, indici e partizioni per uno specifico DBMS?',
            ['Concettuale', 'Logico', 'Fisico', 'Canonico'],
            2,
            'Il modello **fisico** descrive l\'implementazione in una tecnologia specifica: tabelle, colonne, tipi di dati, indici, partizioni.',
            1,
          ),
          q(
            'qc-mod-2',
            MOD,
            'In una tabella con chiave (NumOrdine, CodProdotto), la colonna NomeProdotto dipende solo da CodProdotto. Quale forma normale è violata?',
            ['Prima', 'Seconda', 'Terza', 'Boyce-Codd'],
            1,
            'Un attributo che dipende solo da **una parte** della chiave composta è una dipendenza parziale: viola la **seconda forma normale**.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'normalizzare-ordini', title: 'Normalizza un foglio di ordini', kind: 'scenario', difficulty: 2, minutes: 25, hints: ['Una colonna con più valori viola la 1NF.', 'Cerca gli attributi che dipendono da una parte della chiave.', 'Una relazione molti-a-molti si risolve con un\'entità associativa.'] }, exNormalizzare),
    ],
  },
  {
    id: 'qualita-dati',
    domainId: Q,
    title: 'Qualità dei dati',
    summary: 'Dimensioni della qualità, cause dei problemi, ciclo PDCA, profilazione, regole, monitoraggio e prevenzione.',
    lessons: [
      {
        id: 'qualita',
        title: 'Dimensioni, PDCA e miglioramento della qualità',
        minutes: 11,
        body: l05,
        keyPoints: [
          'Qualità = dati adatti all\'uso dei consumatori.',
          'Dimensioni chiave: completezza, unicità, tempestività, validità, accuratezza, coerenza.',
          'Il miglioramento segue il ciclo Plan-Do-Check-Act.',
          'La prevenzione e l\'analisi delle cause radice battono le correzioni a valle.',
        ],
        quickCheck: [
          q(
            'qc-dq-1',
            Q,
            'Una data di nascita "12/05/1980" ha un formato corretto ma la persona è nata il 21/05/1980. Quale dimensione della qualità è compromessa?',
            ['Validità', 'Accuratezza', 'Completezza', 'Unicità'],
            1,
            'Il valore rispetta il dominio (è **valido**) ma non rappresenta la realtà: è un problema di **accuratezza**.',
            1,
          ),
          q(
            'qc-dq-2',
            Q,
            'Qual è la prima attività per valutare lo stato della qualità di un insieme di dati poco conosciuto?',
            ['Pulizia dei dati', 'Profilazione dei dati', 'Arricchimento', 'Archiviazione'],
            1,
            'La **profilazione** analizza contenuto e struttura (null, valori distinti, formati, intervalli) e permette una valutazione iniziale prima di correggere.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'piano-qualita', title: 'Un piano di qualità per le anagrafiche', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Telefono non valido e pazienti doppi toccano dimensioni diverse.', 'Applica Plan, Do, Check, Act.', 'Correggere a mano cura il sintomo, non la causa.'] }, exQualita),
    ],
  },
  {
    id: 'gestione-metadati',
    domainId: MD,
    title: 'Gestione dei metadati',
    summary: 'Metadati di business, tecnici e operativi, lignaggio, analisi d\'impatto, architetture dei repository, glossario e catalogo.',
    lessons: [
      {
        id: 'metadati',
        title: 'Tipi di metadati, lignaggio e architetture',
        minutes: 10,
        body: l06,
        keyPoints: [
          'Business: definizioni e regole; tecnici: strutture e trasformazioni; operativi: esecuzioni e log.',
          'Il lignaggio guarda all\'origine, l\'analisi d\'impatto guarda a valle.',
          'Architetture: centralizzata, distribuita, ibrida, bidirezionale.',
          'Il metamodello è il modello dei metadati.',
        ],
        quickCheck: [
          q(
            'qc-meta-1',
            MD,
            'Il numero di righe caricate da un job ETL la notte scorsa è un esempio di metadato:',
            ['Di business', 'Tecnico', 'Operativo', 'Di riferimento'],
            2,
            'I risultati delle esecuzioni (conteggi, orari, errori) sono **metadati operativi**.',
            1,
          ),
          q(
            'qc-meta-2',
            MD,
            'Quale architettura dei metadati interroga le fonti in tempo reale senza mantenere un repository persistente?',
            ['Centralizzata', 'Distribuita', 'Ibrida', 'Bidirezionale'],
            1,
            "L'architettura **distribuita** accede ai metadati direttamente dalle fonti: sono sempre aggiornati, ma dipendono dalla disponibilità dei sistemi.",
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'catalogo-metadati', title: 'Metadati per il report di vigilanza', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Classifica prima i metadati nei tre tipi.', 'Verso l\'origine o verso valle?', 'Chi scrive le definizioni di business?'] }, exMetadati),
    ],
  },
  {
    id: 'master-reference',
    domainId: RM,
    title: 'Dati master e di riferimento',
    summary: 'Dati di riferimento e master, golden record, matching, risoluzione delle entità, sopravvivenza e stili di hub.',
    lessons: [
      {
        id: 'mdm-golden-record',
        title: 'Reference data, MDM e golden record',
        minutes: 11,
        body: l07,
        keyPoints: [
          'Reference data classificano; master data descrivono le entità di business.',
          'L\'MDM crea la golden record con matching, risoluzione delle entità e sopravvivenza.',
          'Il falso positivo (unire entità diverse) è l\'errore più grave.',
          'Stili di hub: registry, transaction hub, consolidato.',
        ],
        quickCheck: [
          q(
            'qc-mdm-1',
            RM,
            'Quale di questi è un esempio di **dato di riferimento**?',
            ['Il cliente Mario Bianchi', "L'elenco dei codici valuta ISO 4217", "L'ordine n. 4521", 'Il prodotto "Tazza blu 300 ml"'],
            1,
            'I **dati di riferimento** classificano altri dati e cambiano lentamente: i codici valuta sono un esempio tipico. Cliente e prodotto sono dati master, l\'ordine è transazionale.',
            1,
          ),
          q(
            'qc-mdm-2',
            RM,
            'In quale stile di hub MDM i dati master vengono creati e mantenuti nell\'hub, che aggiorna poi i sistemi?',
            ['Registry', 'Transaction hub', 'Consolidato', 'Data mart'],
            1,
            'Nel **transaction hub** l\'hub è il sistema di registrazione dei dati master; nel **registry** restano solo gli indici verso le fonti.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'mdm-clienti', title: 'Una vista unica dei clienti', kind: 'scenario', difficulty: 3, minutes: 25, hints: ['I sistemi continuano a creare i clienti: questo esclude uno stile.', 'Ogni attributo può avere una fonte autorevole diversa.', 'Usa due soglie per il matching probabilistico.'] }, exMdm),
    ],
  },
  {
    id: 'dw-bi',
    domainId: DW,
    title: 'Data warehouse e business intelligence',
    summary: 'Inmon e Kimball, ODS, data mart, OLAP, modello dimensionale, slowly changing dimensions, ETL e portafoglio BI.',
    lessons: [
      {
        id: 'dw-dimensionale',
        title: 'Architetture DW, modello dimensionale e SCD',
        minutes: 11,
        body: l08,
        keyPoints: [
          'Inmon: orientato ai soggetti, integrato, non volatile, variabile nel tempo; CIF top-down.',
          'Kimball: modello dimensionale, bus matrix e dimensioni conformi; bottom-up.',
          'SCD 1 sovrascrive, SCD 2 aggiunge righe, SCD 3 aggiunge colonne.',
          'Dichiara sempre la granularità della tabella dei fatti.',
        ],
        quickCheck: [
          q(
            'qc-dw-1',
            DW,
            'Quale tipo di Slowly Changing Dimension conserva la storia completa aggiungendo una nuova riga a ogni modifica?',
            ['Tipo 1', 'Tipo 2', 'Tipo 3', 'Tipo 0'],
            1,
            'Lo **SCD tipo 2** aggiunge una riga con una nuova chiave surrogata e le date di validità; il tipo 1 sovrascrive, il tipo 3 tiene solo il valore precedente in una colonna.',
            1,
          ),
          q(
            'qc-dw-2',
            DW,
            'Quale elemento permette, nell\'approccio di Kimball, di integrare data mart di processi diversi?',
            ['Le dimensioni conformi', "L'area di staging", "L'ODS", 'I cubi MOLAP'],
            0,
            'Le **dimensioni conformi**, pianificate con la bus matrix, sono condivise tra i modelli dei diversi processi e permettono analisi integrate.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'scd-agenti', title: 'Storicizza la dimensione Agente', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Storia completa, nessuna storia, solo il valore precedente.', 'Il tipo 2 richiede una chiave surrogata.', 'Parti dal processo di business per scegliere l\'approccio.'] }, exScd),
    ],
  },
  {
    id: 'architettura-dati',
    domainId: A,
    title: 'Architettura dei dati',
    summary: "Architettura d'impresa, Zachman, modello dei dati d'impresa, data flow design, matrici CRUD e roadmap.",
    lessons: [
      {
        id: 'architettura',
        title: "Modello dei dati d'impresa e flussi di dati",
        minutes: 10,
        body: l09,
        keyPoints: [
          "I deliverable principali sono il modello dei dati d'impresa e il data flow design.",
          'Zachman: colonne What, How, Where, Who, When, Why; righe dalle prospettive.',
          'Le matrici CRUD collegano dati, processi e applicazioni.',
          'Senza allineamento al business e governance, l\'architettura resta sulla carta.',
        ],
        quickCheck: [
          q(
            'qc-arch-1',
            A,
            "Nel framework di Zachman, quale colonna corrisponde ai **dati**?",
            ['How', 'What', 'Where', 'Why'],
            1,
            'Le colonne di Zachman sono le domande interrogative: **What** riguarda i dati (inventario), How le funzioni, Where la rete, Who le persone, When il tempo, Why le motivazioni.',
          ),
          q(
            'qc-arch-2',
            A,
            "Quali sono i due deliverable principali dell'architettura dei dati secondo il DMBOK? (Seleziona 2 risposte.)",
            ["Modello dei dati d'impresa", 'Piano di backup', 'Data flow design', 'Glossario di business'],
            [0, 2],
            "Il DMBOK indica il **modello dei dati d'impresa** e il **progetto dei flussi di dati** come deliverable principali dell'architettura dei dati.",
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'matrice-crud', title: 'Matrice CRUD di un ateneo', kind: 'scenario', difficulty: 1, minutes: 15, hints: ['C = crea, R = legge, U = aggiorna, D = elimina.', 'Cerca le entità aggiornate da più applicazioni.', 'Una matrice dati × applicazioni è parte del progetto dei flussi.'] }, exCrud),
    ],
  },
  {
    id: 'integrazione-dati',
    domainId: I,
    title: 'Integrazione e interoperabilità',
    summary: 'ETL ed ELT, latenza, CDC, modelli di interazione, ESB, SOA, virtualizzazione e mapping sorgente-destinazione.',
    lessons: [
      {
        id: 'integrazione',
        title: 'ETL, latenza e modelli di interazione',
        minutes: 10,
        body: l10,
        keyPoints: [
          'ETL trasforma prima di caricare, ELT dopo, nella destinazione.',
          'Il punto-punto non scala: con n sistemi fino a n(n-1)/2 interfacce.',
          'Hub-and-spoke e modello canonico riducono le traduzioni.',
          'Il mapping sorgente-destinazione è un deliverable chiave.',
        ],
        quickCheck: [
          q(
            'qc-dii-1',
            I,
            'Quale tecnica trasferisce solo i dati cambiati dall\'ultimo caricamento, ad esempio leggendo il log del database?',
            ['Replica completa', 'Change Data Capture', 'Virtualizzazione', 'Archiviazione'],
            1,
            'Il **Change Data Capture** rileva le modifiche (con flag, timestamp o log) e trasmette solo quelle.',
            1,
          ),
          q(
            'qc-dii-2',
            I,
            'Quale modello di interazione riduce il numero di interfacce facendo passare tutti gli scambi da un punto centrale?',
            ['Point-to-point', 'Hub-and-spoke', 'Batch', 'Sincrono'],
            1,
            'Nel modello **hub-and-spoke** ogni sistema si collega solo all\'hub, invece che a ogni altro sistema.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'integrazione-hub', title: 'Dal punto-punto a un hub', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Calcola n(n-1)/2.', 'Un formato canonico riduce le traduzioni.', 'Ogni requisito ha una latenza diversa.'] }, exHub),
    ],
  },
  {
    id: 'sicurezza-dati',
    domainId: S,
    title: 'Sicurezza dei dati',
    summary: 'Le 4 A, requisiti, classificazioni di riservatezza e normative, crittografia, mascheramento, minacce e ruoli.',
    lessons: [
      {
        id: 'sicurezza',
        title: 'Requisiti, classificazione e controlli',
        minutes: 11,
        body: l11,
        keyPoints: [
          'Le 4 A: Access, Audit, Authentication, Authorization (più Entitlement).',
          'Classificazione di riservatezza e categorie normative sono distinte.',
          'Mascheramento statico (persistente) o dinamico (in lettura).',
          'Permessi ai ruoli, privilegio minimo, disattivazione degli account inattivi.',
        ],
        quickCheck: [
          q(
            'qc-sec-1',
            S,
            'Gli sviluppatori ricevono una copia del database di produzione in cui i nomi sono sostituiti in modo permanente. Quale tecnica è stata usata?',
            ['Mascheramento dinamico', 'Mascheramento statico (persistente)', 'Crittografia asimmetrica', 'Monitoraggio passivo'],
            1,
            'Il **mascheramento statico** modifica i dati in modo permanente nella copia; quello **dinamico** li maschera al momento della lettura senza cambiarli.',
            1,
          ),
          q(
            'qc-sec-2',
            S,
            'PCI-DSS è un esempio di:',
            ['Legge europea sulla privacy', 'Standard di settore per i dati delle carte di pagamento', 'Algoritmo di crittografia', 'Modello di maturità'],
            1,
            '**PCI-DSS** è uno **standard di settore** (contrattuale) per la protezione dei dati delle carte di pagamento.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'classificazione-sicurezza', title: 'Classifica e proteggi i dati sanitari', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Riservatezza e categoria normativa sono due assi diversi.', 'Le copie per gli sviluppatori vanno mascherate in modo permanente.', 'Pensa agli account di chi ha lasciato l\'azienda.'] }, exSicurezza),
    ],
  },
  {
    id: 'documenti-contenuti',
    domainId: D,
    title: 'Documenti e contenuti',
    summary: 'Dati non strutturati, records management, retention, GARP, e-discovery, tassonomie, ontologie e ECM.',
    lessons: [
      {
        id: 'documenti',
        title: 'Records management, GARP ed e-discovery',
        minutes: 10,
        body: l12,
        keyPoints: [
          'Un record è prova di un\'attività: tutti i record sono documenti, non il contrario.',
          'GARP: responsabilità, integrità, protezione, conformità, disponibilità, conservazione, eliminazione, trasparenza.',
          'Il legal hold sospende l\'eliminazione.',
          'Tassonomie, vocabolari controllati e ontologie organizzano i contenuti.',
        ],
        quickCheck: [
          q(
            'qc-doc-1',
            D,
            'Quale documento stabilisce per quanto tempo conservare ogni tipo di record?',
            ['Il glossario di business', 'Il piano di conservazione (retention schedule)', 'Il modello dei dati d\'impresa', 'La matrice CRUD'],
            1,
            'Il **retention schedule** indica i periodi di conservazione e le azioni di eliminazione per ogni tipo di record.',
            1,
          ),
          q(
            'qc-doc-2',
            D,
            'Quale organizzazione ha definito i principi GARP?',
            ['ISO', 'ARMA International', 'DAMA International', 'W3C'],
            1,
            'I **Generally Accepted Recordkeeping Principles** sono stati pubblicati da **ARMA International**.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'retention-contratti', title: 'Riordina i documenti di uno studio', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Un record documenta un\'attività o un accordo.', 'Durante una causa non si elimina nulla di pertinente.', 'Ripassa gli otto principi GARP.'] }, exRetention),
    ],
  },
  {
    id: 'storage-operations',
    domainId: O,
    title: 'Archiviazione e operazioni',
    summary: 'Ruoli dei DBA, ACID e BASE, teorema CAP, architetture, backup e ripristino, RTO e RPO, SLA e ambienti.',
    lessons: [
      {
        id: 'continuita-operativa',
        title: 'Database, continuità operativa e livelli di servizio',
        minutes: 10,
        body: l13,
        keyPoints: [
          'ACID per le transazioni relazionali, BASE per molti sistemi distribuiti.',
          'CAP: con una partizione si sceglie tra coerenza e disponibilità.',
          'RTO = tempo per ripartire; RPO = dati che si possono perdere.',
          'Production DBA, application DBA, procedural DBA.',
        ],
        quickCheck: [
          q(
            'qc-ops-1',
            O,
            'Il business accetta di perdere al massimo 10 minuti di transazioni in caso di guasto. Quale parametro sta definendo?',
            ['RTO', 'RPO', 'SLA di prestazione', 'MTBF'],
            1,
            "L'**RPO** (Recovery Point Objective) indica la quantità massima di dati, misurata in tempo, che si può perdere.",
            1,
          ),
          q(
            'qc-ops-2',
            O,
            "Nell'acronimo ACID, che cosa garantisce l'**atomicità**?",
            [
              'Che i dati confermati sopravvivano ai guasti',
              'Che una transazione sia eseguita completamente o per niente',
              'Che le transazioni concorrenti non si vedano a vicenda',
              'Che i dati siano replicati su più nodi',
            ],
            1,
            "L'**atomicità** significa tutto o niente. La sopravvivenza ai guasti è la durabilità, la separazione delle transazioni concorrenti è l'isolamento.",
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'continuita-db', title: 'Backup e disponibilità del database ordini', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Un backup notturno quanti dati può perdere?', 'I log delle transazioni riducono l\'RPO, la replica riduce l\'RTO.', 'Pianificate e non pianificate: lo SLA le distingue?'] }, exContinuita),
    ],
  },
];
