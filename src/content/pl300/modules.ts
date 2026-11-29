import type { Module } from '../../types';
import { exercise, q } from '../helpers';

import l01 from './lessons/01-connessioni.md?raw';
import l02 from './lessons/02-profilazione.md?raw';
import l03 from './lessons/03-trasformazioni.md?raw';
import l04 from './lessons/04-combinare-caricare.md?raw';
import l05 from './lessons/05-modello-relazioni.md?raw';
import l06 from './lessons/06-tabella-date.md?raw';
import l07 from './lessons/07-dax-calculate.md?raw';
import l08 from './lessons/08-time-intelligence.md?raw';
import l09 from './lessons/09-prestazioni.md?raw';
import l10 from './lessons/10-creare-report.md?raw';
import l11 from './lessons/11-storytelling.md?raw';
import l12 from './lessons/12-tendenze-anomalie.md?raw';
import l13 from './lessons/13-workspace-app.md?raw';
import l14 from './lessons/14-gateway-aggiornamento.md?raw';
import l15 from './lessons/15-sicurezza.md?raw';

import exUnpivot from './exercises/unpivot-budget.md?raw';
import exConnessione from './exercises/scelta-connessione.md?raw';
import exModello from './exercises/modello-ordini.md?raw';
import exTempo from './exercises/misure-tempo.md?raw';
import exLento from './exercises/report-lento.md?raw';
import exNavigazione from './exercises/navigazione-segnalibri.md?raw';
import exAnomalie from './exercises/analisi-anomalie.md?raw';
import exRls from './exercises/rls-dinamica.md?raw';
import exDistribuzione from './exercises/piano-distribuzione.md?raw';

const P = 'preparare';
const M = 'modellare';
const V = 'visualizzare';
const G = 'gestire';

export const modules: Module[] = [
  {
    id: 'connettere-pulire',
    domainId: P,
    title: 'Connettersi ai dati e profilarli',
    summary: 'Origini dati, Import o DirectQuery, credenziali e livelli di privacy, parametri, profilazione e qualità dei dati.',
    lessons: [
      {
        id: 'connessioni',
        title: 'Origini dati, modalità di connessione e parametri',
        minutes: 9,
        body: l01,
        keyPoints: [
          'Parti da Import; scegli DirectQuery per dati quasi in tempo reale o volumi che non stanno in memoria.',
          'Se esiste un modello semantico condiviso, collegati a quello invece di ricrearlo.',
          'Credenziali, percorso e livello di privacy si cambiano in Impostazioni origine dati.',
          'I parametri sostituiscono valori fissi (server, database, percorso) e si modificano anche nel servizio.',
        ],
        quickCheck: [
          q(
            'qc-conn-1',
            P,
            'Il team commerciale vuole vedere gli ordini inseriti negli ultimi minuti da un database di 2 miliardi di righe. Quale modalità di connessione scegli per la tabella degli ordini?',
            ['Import', 'DirectQuery', 'Import con aggiornamento settimanale', 'Connessione a un file .pbids'],
            1,
            "**DirectQuery** lascia i dati nella sorgente e interroga il database a ogni interazione: dati sempre aggiornati e nessun limite di memoria. Import mostrerebbe i dati solo all'ultimo refresh.",
            1,
          ),
          q(
            'qc-conn-2',
            P,
            'Vuoi che lo stesso file .pbix punti al database di test in sviluppo e a quello di produzione dopo la pubblicazione, senza modificare le query. Cosa usi?',
            ['Una colonna condizionale', 'Un parametro per il nome del database', 'Un livello di privacy Organizzativo', 'Una query duplicata per ogni ambiente'],
            1,
            'Un **parametro** sostituisce il valore fisso nella funzione di origine. Nel servizio lo modifichi dalle impostazioni del modello semantico senza ripubblicare.',
          ),
        ],
      },
      {
        id: 'profilazione',
        title: 'Profilare e pulire i dati',
        minutes: 8,
        body: l02,
        keyPoints: [
          'Qualità colonna: validi, errori, vuoti. Distribuzione: distinti e univoci. Profilo: statistiche complete.',
          'La profilazione usa le prime 1000 righe: cambiala in "intero set di dati" dalla barra di stato.',
          'Taglia, Pulisci, Maiuscole iniziali e Sostituisci valori risolvono le incoerenze.',
          'Power Query distingue maiuscole e minuscole, il modello no.',
        ],
        quickCheck: [
          q(
            'qc-prof-1',
            P,
            'Nella distribuzione di una colonna `CodiceCliente` leggi "1.000 distinti, 1.000 univoci" ma la tabella ha 250.000 righe. Cosa significa?',
            [
              'La colonna è una chiave valida',
              'La profilazione considera solo le prime 1000 righe',
              'Ci sono 249.000 valori null',
              'La colonna contiene errori',
            ],
            1,
            "Per impostazione predefinita la profilazione si basa sulle **prime 1000 righe**. Per valutare l'univocità reale passa a *Profilazione colonne basata sull'intero set di dati*.",
          ),
          q(
            'qc-prof-2',
            P,
            'I nomi delle città arrivano come "milano", " Milano" e "MILANO". Quali trasformazioni li uniformano? (Seleziona 2 risposte.)',
            ['Taglia', 'Maiuscole iniziali', 'Rimuovi duplicati', 'Trasponi'],
            [0, 1],
            '**Taglia** rimuove gli spazi iniziali e finali, **Maiuscole iniziali** porta tutti i valori a "Milano". Rimuovere i duplicati non corregge i valori.',
            1,
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'scelta-connessione', title: 'Scegli modalità di connessione e gateway', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Valuta volume e freschezza richiesta per ogni tabella.', 'Una dimensione usata sia da tabelle Import sia DirectQuery ha una modalità dedicata.', 'Il gateway serve solo per le origini dentro la rete aziendale.'] }, exConnessione),
    ],
  },
  {
    id: 'trasformare-caricare',
    domainId: P,
    title: 'Trasformare e caricare i dati',
    summary: 'Tipi di dati, colonne, raggruppamenti, pivot e unpivot, JSON, merge e append, query di riferimento, fatti e dimensioni.',
    lessons: [
      {
        id: 'trasformazioni',
        title: 'Tipi, colonne, unpivot e dati semistrutturati',
        minutes: 9,
        body: l03,
        keyPoints: [
          'Scegli il tipo più preciso: intero per le chiavi, decimale fisso per gli importi, Data senza ora quando possibile.',
          'Unpivot altre colonne resiste all\'arrivo di nuove colonne.',
          'Raggruppa per riduce le righe e la granularità.',
          'Il query folding delega i passaggi alla sorgente: verificalo con Visualizza query nativa.',
        ],
        quickCheck: [
          q(
            'qc-trasf-1',
            P,
            'Un foglio Excel ha le colonne `Prodotto`, `Gen`, `Feb`, `Mar`... e ogni mese ne arriva una nuova. Quale trasformazione usi per ottenere le colonne `Mese` e `Valore`?',
            ['Pivot sulla colonna Prodotto', 'Unpivot altre colonne selezionando Prodotto', 'Trasponi', 'Unpivot solo le colonne selezionate Gen–Mar'],
            1,
            "**Unpivot altre colonne** indica solo le colonne fisse: i mesi futuri vengono trasformati automaticamente. Selezionando solo Gen–Mar la query ignorerebbe le colonne nuove.",
            1,
          ),
          q(
            'qc-trasf-2',
            P,
            'Come verifichi se un passaggio di Power Query viene ancora eseguito dal database di origine?',
            ['Con Performance Analyzer', 'Con il tasto destro sul passaggio › Visualizza query nativa', 'Con Qualità colonna', 'Con la vista query DAX'],
            1,
            'Se **Visualizza query nativa** è disponibile, il passaggio è tradotto nella query della sorgente (query folding). Se è disattivato, il folding si è interrotto prima.',
          ),
        ],
      },
      {
        id: 'combinare-caricare',
        title: 'Merge, append, fatti e dimensioni',
        minutes: 9,
        body: l04,
        keyPoints: [
          'Merge = join (affianca colonne); Append = UNION ALL (impila righe).',
          'Anti sinistro trova le righe senza corrispondenza.',
          'Riferimento parte dal risultato di un\'altra query; Duplica copia i passaggi in modo indipendente.',
          'Disattiva Abilita caricamento per le query di appoggio.',
        ],
        quickCheck: [
          q(
            'qc-comb-1',
            P,
            'Da una query grezza `Ordini` vuoi derivare la dimensione Cliente e la tabella Vendite, in modo che una correzione alla query grezza valga per entrambe. Cosa crei?',
            ['Due query duplicate', 'Due query di riferimento', 'Due tabelle calcolate in DAX', 'Una query accodata'],
            1,
            'Una query di **riferimento** parte dal risultato della query di base: ogni modifica a `Ordini` si propaga. Una query **duplicata** copia i passaggi e diventa indipendente.',
            1,
          ),
          q(
            'qc-comb-2',
            P,
            'Una tabella di mapping serve solo come appoggio per un merge e non deve comparire nel modello. Cosa fai?',
            ['La nascondi nella vista report', 'Disattivi Abilita caricamento', 'Disattivi Includi nell\'aggiornamento del report', 'La elimini dopo il merge'],
            1,
            'Con **Abilita caricamento** disattivato la query resta disponibile in Power Query (anche per i merge) ma non viene caricata nel modello. Eliminarla romperebbe il merge.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'unpivot-budget', title: 'Pulisci e trasforma un budget in Excel', kind: 'codice', language: 'powerquery', difficulty: 2, minutes: 25, hints: ['Indica solo le colonne fisse e lascia che i mesi diventino righe.', 'Text.Trim e Text.Proper uniformano i nomi.', 'try ... otherwise evita gli errori di conversione.'] }, exUnpivot),
    ],
  },
  {
    id: 'progettare-modello',
    domainId: M,
    title: 'Progettare il modello semantico',
    summary: 'Proprietà di tabelle e colonne, relazioni, cardinalità, ruoli multipli, tabella data, colonne e tabelle calcolate.',
    lessons: [
      {
        id: 'modello-relazioni',
        title: 'Proprietà, relazioni e dimensioni con ruoli multipli',
        minutes: 9,
        body: l05,
        keyPoints: [
          'Schema a stella: dimensioni che filtrano i fatti con relazioni 1:* a direzione singola.',
          'Una sola relazione attiva tra due tabelle; le altre con USERELATIONSHIP.',
          'Ordina per colonna per mesi e giorni; Non riepilogare per anni e codici.',
          'Nascondere una colonna non la rimuove dalla memoria.',
        ],
        quickCheck: [
          q(
            'qc-mod-1',
            M,
            'In un grafico i mesi compaiono in ordine alfabetico (aprile, agosto, dicembre...). Come risolvi in modo permanente?',
            ['Ordini il visual per Vendite', 'Imposti Ordina per colonna su NumeroMese per la colonna NomeMese', 'Rinomini i mesi con un numero davanti', 'Crei una gerarchia'],
            1,
            '**Ordina per colonna** dice al modello di ordinare `NomeMese` secondo `NumeroMese`, in tutti i visual.',
            1,
          ),
          q(
            'qc-mod-2',
            M,
            'La tabella Vendite ha `DataOrdine` e `DataConsegna`, entrambe collegate alla tabella Data. Cosa succede alla seconda relazione?',
            ['Viene creata come relazione attiva', 'Resta inattiva e si usa con USERELATIONSHIP', 'Power BI la crea come molti-a-molti', 'Non è possibile crearla'],
            1,
            "Tra due tabelle può esistere **una sola relazione attiva**. L'altra è inattiva (tratteggiata) e si attiva nelle misure con `USERELATIONSHIP`.",
          ),
        ],
      },
      {
        id: 'tabella-date',
        title: 'Tabella data, colonne calcolate e tabelle calcolate',
        minutes: 8,
        body: l06,
        keyPoints: [
          'La time intelligence richiede una tabella data continua contrassegnata come tabella data.',
          'CALENDAR e CALENDARAUTO generano le date; disattiva Data/ora automatica.',
          'Misura se il valore reagisce ai filtri; colonna se serve per filtrare o raggruppare.',
          'RELATED legge dal lato uno; RELATEDTABLE dal lato molti.',
        ],
        quickCheck: [
          q(
            'qc-date-1',
            M,
            'Vuoi uno slicer con le fasce d\'età dei clienti ("18–30", "31–50", "Oltre 50"). Cosa crei?',
            ['Una misura', 'Una colonna calcolata (o una colonna in Power Query)', 'Un gruppo di calcolo', 'Un calcolo visivo'],
            1,
            'Gli slicer usano **colonne**. Una misura non può essere messa in uno slicer perché non ha valori per riga.',
            1,
          ),
          q(
            'qc-date-2',
            M,
            'Quale funzione DAX crea una tabella con tutte le date degli anni presenti nel modello?',
            ['DATESYTD', 'CALENDARAUTO', 'TODAY', 'DATEADD'],
            1,
            '`CALENDARAUTO()` analizza le colonne data del modello e genera un intervallo continuo che copre **anni interi**.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'modello-ordini', title: 'Da una tabella piatta a uno schema a stella', kind: 'scenario', difficulty: 2, minutes: 25, hints: ['Parti da query di riferimento della tabella grezza.', 'Le dimensioni hanno una riga per chiave.', 'Pensa alle due date: relazione inattiva o due tabelle.'] }, exModello),
    ],
  },
  {
    id: 'calcoli-dax',
    domainId: M,
    title: 'Calcoli con DAX',
    summary: 'Misure, CALCULATE, iteratori, variabili, statistiche, time intelligence, misure semi-additive, misure rapide e gruppi di calcolo.',
    lessons: [
      {
        id: 'dax-calculate',
        title: 'Misure, CALCULATE e variabili',
        minutes: 11,
        body: l07,
        keyPoints: [
          'Preferisci misure esplicite; usa DIVIDE invece di /.',
          'Gli iteratori (SUMX...) calcolano riga per riga.',
          'CALCULATE modifica il contesto di filtro; ALL rimuove filtri, ALLSELECTED mantiene quelli esterni.',
          'Le variabili sono valutate una volta, dove sono definite.',
        ],
        quickCheck: [
          q(
            'qc-dax-1',
            M,
            'Vuoi la percentuale di ogni categoria sul totale di **tutte** le categorie, anche quando il visual mostra solo una categoria per riga. Quale espressione usi al denominatore?',
            ['`[Vendite]`', '`CALCULATE ( [Vendite], ALL ( Prodotto[Categoria] ) )`', '`SUMX ( Prodotto, [Vendite] )`', '`CALCULATE ( [Vendite], Prodotto[Categoria] )`'],
            1,
            '`ALL ( Prodotto[Categoria] )` rimuove il filtro della riga sulla categoria, così il denominatore è il totale di tutte le categorie.',
          ),
          q(
            'qc-dax-2',
            M,
            'Perché si preferisce `DIVIDE ( [A], [B] )` a `[A] / [B]`?',
            ['È l\'unico modo per dividere due misure', 'Gestisce la divisione per zero restituendo un valore vuoto', 'Arrotonda il risultato', 'Funziona solo con le colonne calcolate'],
            1,
            '`DIVIDE` restituisce un valore vuoto (o un risultato alternativo) quando il denominatore è zero o vuoto, invece di un errore o di infinito.',
            1,
          ),
        ],
      },
      {
        id: 'time-intelligence',
        title: 'Time intelligence, semi-additività e gruppi di calcolo',
        minutes: 11,
        body: l08,
        keyPoints: [
          'TOTALYTD con fine anno fiscale, SAMEPERIODLASTYEAR, DATEADD, DATESINPERIOD.',
          'Saldi e giacenze sono semi-additivi: usa LASTDATE, LASTNONBLANK o OPENINGBALANCE*.',
          'Le misure rapide generano DAX che puoi leggere e modificare.',
          'I gruppi di calcolo applicano la stessa logica a molte misure con SELECTEDMEASURE().',
        ],
        quickCheck: [
          q(
            'qc-ti-1',
            M,
            "L'anno fiscale termina il 31 marzo. Come calcoli il progressivo da inizio anno fiscale?",
            ['`TOTALYTD ( [Vendite], \'Data\'[Data] )`', '`TOTALYTD ( [Vendite], \'Data\'[Data], "31/3" )`', '`SAMEPERIODLASTYEAR ( \'Data\'[Data] )`', '`DATEADD ( \'Data\'[Data], -3, MONTH )`'],
            1,
            'Il terzo argomento di `TOTALYTD` indica la **data di fine anno**. Senza, il progressivo riparte il 1° gennaio.',
          ),
          q(
            'qc-ti-2',
            M,
            'Quale di questi valori è **semi-additivo**?',
            ['Quantità venduta', 'Giacenza di magazzino a fine giornata', 'Numero di ordini', 'Importo fatturato'],
            1,
            'La **giacenza** si somma tra prodotti e magazzini, ma non nel tempo: per un mese va mostrato il valore dell\'ultimo giorno, non la somma dei giorni.',
            1,
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'misure-tempo', title: 'Misure di time intelligence e giacenze', kind: 'codice', language: 'dax', difficulty: 2, minutes: 25, hints: ['TOTALYTD accetta la data di fine anno come terzo argomento.', 'Usa variabili e DIVIDE per la crescita.', 'Per la giacenza trova prima l\'ultima data con dati nel periodo.'] }, exTempo),
    ],
  },
  {
    id: 'ottimizzare',
    domainId: M,
    title: 'Ottimizzare le prestazioni del modello',
    summary: 'Righe e colonne inutili, cardinalità, granularità, Performance Analyzer e vista query DAX.',
    lessons: [
      {
        id: 'prestazioni',
        title: 'Modelli leggeri e report veloci',
        minutes: 9,
        body: l09,
        keyPoints: [
          'La memoria dipende dalla cardinalità: rimuovi colonne ad alto numero di valori distinti.',
          'Riduci righe e granularità quando il dettaglio non serve.',
          'Performance Analyzer separa query DAX, visualizzazione e altro.',
          'Copia query porta la query di un visual nella vista query DAX.',
        ],
        quickCheck: [
          q(
            'qc-perf-1',
            M,
            'In Performance Analyzer un visual mostra 50 ms di query DAX, 80 ms di visualizzazione e 4.000 ms in "Altro". Qual è la causa più probabile?',
            ['Una misura DAX inefficiente', 'Troppi visual sulla pagina che competono per il motore', 'Un modello troppo grande', 'Il gateway offline'],
            1,
            'Il tempo **Altro** è soprattutto attesa: il visual aspetta che finiscano le query degli altri. Riduci il numero di visual sulla pagina.',
          ),
          q(
            'qc-perf-2',
            M,
            'Gli utenti analizzano le vendite al massimo per giorno e negozio, ma la tabella contiene ogni riga di scontrino. Quale intervento riduce di più il modello?',
            ['Nascondere le colonne degli scontrini', 'Raggruppare le righe per giorno, negozio e prodotto in Power Query', 'Creare una gerarchia di date', 'Attivare Data/ora automatica'],
            1,
            '**Ridurre la granularità** con *Raggruppa per* diminuisce drasticamente le righe. Nascondere le colonne non libera memoria.',
            1,
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'report-lento', title: 'Diagnostica e accelera un report lento', kind: 'scenario', difficulty: 3, minutes: 25, hints: ['Separa tempi di query, di disegno e di attesa.', 'Chiediti a quale dettaglio lavorano davvero gli utenti.', 'Guarda le colonne con più valori distinti.'] }, exLento),
    ],
  },
  {
    id: 'report-storytelling',
    domainId: V,
    title: 'Creare report efficaci',
    summary: 'Visual, temi, formattazione condizionale, filtri, report impaginati, calcoli visivi, segnalibri, drill-through, interazioni e mobile.',
    lessons: [
      {
        id: 'creare-report',
        title: 'Visual, formattazione, filtri e calcoli visivi',
        minutes: 10,
        body: l10,
        keyPoints: [
          'Scegli il visual in base alla domanda: confronto, andamento, composizione, relazione.',
          'Il tema JSON uniforma colori e caratteri tra report.',
          'Filtri a livello di visual, pagina e report; si possono bloccare o nascondere.',
          'Report impaginati per la stampa; Analizza in Excel richiede il permesso Build.',
        ],
        quickCheck: [
          q(
            'qc-rep-1',
            V,
            'Vuoi mostrare come si passa dall\'utile dell\'anno scorso a quello di quest\'anno, evidenziando i contributi positivi e negativi di ogni divisione. Quale visual usi?',
            ['Grafico a torta', 'Grafico a cascata', 'Imbuto', 'Grafico a dispersione'],
            1,
            'Il **grafico a cascata** mostra come aumenti e diminuzioni successivi portano da un valore iniziale a uno finale.',
            1,
          ),
          q(
            'qc-rep-2',
            V,
            "L'ufficio amministrativo deve stampare ogni mese un elenco di 40 pagine di fatture, con intestazioni ripetute su ogni pagina. Cosa crei?",
            ['Un dashboard', 'Un report impaginato', 'Un report con layout per dispositivi mobili', 'Una scorecard'],
            1,
            'I **report impaginati** (Report Builder) sono progettati per stampa ed esportazione, con layout preciso e tabelle che si estendono su molte pagine.',
          ),
        ],
      },
      {
        id: 'storytelling',
        title: 'Segnalibri, navigazione, drill-through e interazioni',
        minutes: 10,
        body: l11,
        keyPoints: [
          'Un segnalibro salva filtri e visibilità: deseleziona Dati per non reimpostare i filtri.',
          'Il riquadro Selezione gestisce visibilità, gruppi, livelli e ordine di tabulazione.',
          'Drill-through porta a un\'altra pagina filtrata; drill-down scende nella gerarchia dello stesso visual.',
          'Sincronizza filtri dei dati: colonne Sincronizza e Visibile per pagina.',
        ],
        quickCheck: [
          q(
            'qc-story-1',
            V,
            'Selezionando una barra in un grafico, una scheda con il totale aziendale cambia valore, ma deve restare fissa. Cosa configuri?',
            ['Un filtro a livello di report', 'Modifica interazioni impostando Nessuna sulla scheda', 'Un segnalibro', 'La sincronizzazione degli slicer'],
            1,
            'Con **Modifica interazioni** scegli per ogni visual se il filtro incrociato lo filtra, lo evidenzia o non ha effetto (**Nessuna**).',
            1,
          ),
          q(
            'qc-story-2',
            V,
            'Uno slicer Regione deve filtrare tutte le pagine del report ma comparire solo nella prima. Cosa usi?',
            ['Un filtro a livello di pagina', 'Sincronizza filtri dei dati, con Visibile solo sulla prima pagina', 'Un segnalibro per pagina', 'Un drill-through'],
            1,
            'Nel riquadro **Sincronizza filtri dei dati** la colonna *Sincronizza* decide dove lo slicer filtra e la colonna *Visibile* dove compare.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'navigazione-segnalibri', title: 'Navigazione, segnalibri e drill-through', kind: 'lab', difficulty: 2, minutes: 30, hints: ['Un segnalibro può non catturare i dati.', 'Lo slicer sincronizzato può essere invisibile.', 'Il drill-through si configura sulla pagina di destinazione.'] }, exNavigazione),
    ],
  },
  {
    id: 'tendenze',
    domainId: V,
    title: 'Individuare pattern e tendenze',
    summary: 'Analizza, gruppi e contenitori, clustering, visual di IA, linee di riferimento, previsioni, anomalie e metriche.',
    lessons: [
      {
        id: 'tendenze-anomalie',
        title: 'Analisi, visual di IA, previsioni e anomalie',
        minutes: 9,
        body: l12,
        keyPoints: [
          'Spiega l\'aumento/la diminuzione trova i fattori di una variazione.',
          'Gruppi per valori di testo, contenitori per intervalli numerici o di date, clustering sul grafico a dispersione.',
          'Influenzatori chiave e albero di scomposizione spiegano una metrica.',
          'Previsione e rilevamento anomalie richiedono un grafico a linee con asse continuo.',
        ],
        quickCheck: [
          q(
            'qc-tend-1',
            V,
            'Vuoi capire quali caratteristiche dei clienti aumentano la probabilità di abbandono (churn). Quale visual usi?',
            ['Albero di scomposizione', 'Influenzatori chiave', 'Grafico a cascata', 'Scheda multiriga'],
            1,
            "**Influenzatori chiave** analizza quali fattori fanno aumentare o diminuire una metrica o la probabilità di un risultato, e li ordina per impatto.",
            1,
          ),
          q(
            'qc-tend-2',
            V,
            "Il riquadro Analisi di un grafico a linee non mostra l'opzione Previsione. Qual è la causa più probabile?",
            ['Il grafico ha un asse X di tipo categoria invece che continuo', 'Il modello è in Import', 'Il report non è pubblicato', 'Manca una linea di tendenza'],
            0,
            'La **previsione** richiede un asse temporale **continuo** e una sola serie di valori.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'analisi-anomalie', title: 'Trova cause, anomalie e tendenze', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Esiste un visual che spiega cosa influenza un risultato.', 'Anomalie e previsioni stanno nel riquadro Analisi.', 'Gli obiettivi con responsabile e stato si gestiscono nel servizio.'] }, exAnomalie),
    ],
  },
  {
    id: 'workspace-distribuzione',
    domainId: G,
    title: 'Workspace, distribuzione e aggiornamento',
    summary: 'Ruoli del workspace, app e audience, dashboard, sottoscrizioni, avvisi, approvazione, gateway e aggiornamento pianificato.',
    lessons: [
      {
        id: 'workspace-app',
        title: 'Workspace, app e distribuzione dei contenuti',
        minutes: 10,
        body: l13,
        keyPoints: [
          'Ruoli: Admin > Member > Contributor > Viewer.',
          "L'app distribuisce contenuti a un pubblico ampio; le modifiche si vedono dopo Aggiorna app.",
          'Avvisi sui dati solo su riquadri scheda, KPI e misuratore di un dashboard.',
          'Promosso: chi può modificare. Certificato: solo revisori autorizzati.',
        ],
        quickCheck: [
          q(
            'qc-ws-1',
            G,
            'Hai modificato un report nel workspace, ma gli utenti che usano l\'app vedono ancora la versione precedente. Cosa manca?',
            ['Ripubblicare il file .pbix', 'Aggiornare l\'app', 'Aggiornare il modello semantico', 'Assegnare il ruolo Viewer agli utenti'],
            1,
            "L'**app** è un pacchetto separato: le modifiche nel workspace arrivano agli utenti solo dopo **Aggiorna app**.",
            1,
          ),
          q(
            'qc-ws-2',
            G,
            'Un manager vuole ricevere una notifica quando il numero di reclami supera 100. Dove imposti l\'avviso?',
            ['Su un visual del report', 'Su un riquadro scheda di un dashboard', 'Nelle impostazioni del modello semantico', 'In una sottoscrizione email'],
            1,
            'Gli **avvisi sui dati** si configurano sui riquadri di un **dashboard** di tipo scheda, KPI o misuratore.',
          ),
        ],
      },
      {
        id: 'gateway-aggiornamento',
        title: 'Gateway e aggiornamento pianificato',
        minutes: 8,
        body: l14,
        keyPoints: [
          'Il gateway dati locale serve per origini nella rete aziendale, sia per Import sia per DirectQuery.',
          'OneDrive, SharePoint Online e origini cloud non richiedono il gateway.',
          'Pro: fino a 8 aggiornamenti al giorno; Premium/Fabric: fino a 48.',
          'Dopo 4 errori consecutivi l\'aggiornamento pianificato si disattiva.',
        ],
        quickCheck: [
          q(
            'qc-gw-1',
            G,
            'Quale di queste origini richiede un gateway dati locale per l\'aggiornamento pianificato?',
            ['Un file Excel su SharePoint Online', 'Un database Azure SQL pubblico', 'Un file CSV su una cartella condivisa `\\\\fileserver\\report`', 'Un lakehouse di Fabric'],
            2,
            'Una **cartella condivisa di rete** è dentro la rete aziendale: il servizio cloud la raggiunge solo tramite il gateway.',
            1,
          ),
          q(
            'qc-gw-2',
            G,
            'Con una licenza Pro, quante volte al giorno al massimo puoi pianificare l\'aggiornamento di un modello Import?',
            ['4', '8', '24', '48'],
            1,
            'Con **Pro** fino a **8** aggiornamenti pianificati al giorno; con capacità Premium o Fabric fino a 48.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'piano-distribuzione', title: 'Piano di distribuzione nel servizio', kind: 'scenario', difficulty: 2, minutes: 20, hints: ['Pubblici diversi nella stessa app: pensa alle audience.', 'Gli avvisi vivono sui dashboard.', 'Per costruire report su un modello altrui serve un permesso specifico.'] }, exDistribuzione),
    ],
  },
  {
    id: 'sicurezza',
    domainId: G,
    title: 'Sicurezza e governance',
    summary: 'Accesso agli item, permessi sul modello semantico, RLS statica e dinamica, membri dei ruoli, etichette di riservatezza.',
    lessons: [
      {
        id: 'sicurezza-rls',
        title: 'Permessi, RLS ed etichette di riservatezza',
        minutes: 10,
        body: l15,
        keyPoints: [
          'Build sul modello permette di creare report e usare Analizza in Excel.',
          'RLS statica: un ruolo per valore. Dinamica: USERPRINCIPALNAME().',
          'I membri dei ruoli si assegnano nel servizio, preferibilmente come gruppi.',
          'La RLS vale per i Viewer, non per Admin, Member e Contributor.',
        ],
        quickCheck: [
          q(
            'qc-sec-1',
            G,
            'Vuoi un solo ruolo RLS in cui ogni venditore vede solo le proprie righe, in base all\'account con cui accede. Quale funzione usi nel filtro?',
            ['USERNAME() confrontato con il nome visualizzato', 'USERPRINCIPALNAME()', 'SELECTEDVALUE()', 'LOOKUPVALUE() senza filtri'],
            1,
            '`USERPRINCIPALNAME()` restituisce l\'UPN (di solito l\'email) dell\'utente connesso: è la base della **RLS dinamica**.',
            1,
          ),
          q(
            'qc-sec-2',
            G,
            'Un utente con ruolo **Member** nel workspace vede tutte le righe nonostante sia assegnato a un ruolo RLS. Perché?',
            ['Il ruolo RLS non è stato pubblicato', 'La RLS non si applica a chi ha permessi di modifica sul modello', 'Manca l\'etichetta di riservatezza', 'Serve una licenza Premium'],
            1,
            'Admin, Member e Contributor possono modificare il modello e **non** sono soggetti alla RLS. Gli utenti da filtrare devono essere Viewer o accedere tramite app o condivisione.',
          ),
        ],
      },
    ],
    exercises: [
      exercise({ id: 'rls-dinamica', title: 'RLS dinamica con una tabella di responsabili', kind: 'codice', language: 'dax', difficulty: 3, minutes: 25, hints: ['La tabella Responsabili deve filtrare Area.', 'USERPRINCIPALNAME() restituisce l\'utente connesso.', 'I ruoli si popolano nel servizio, non in Desktop.'] }, exRls),
    ],
  },
];
