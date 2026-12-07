L'**architettura dei dati** (*Data Architecture*) definisce il progetto per gestire gli asset di dati in linea con la strategia dell'organizzazione: quali dati servono, come sono strutturati, dove risiedono e come si muovono.

## Posizione nell'architettura d'impresa

L'architettura d'impresa (*Enterprise Architecture*) comprende più domini: **business**, **dati**, **applicazioni** e **tecnologia**. L'architettura dei dati fa da ponte tra strategia di business ed esecuzione tecnica.

Il **framework di Zachman** è un'ontologia a matrice per descrivere un'impresa:

- colonne: le domande **What** (dati), **How** (funzioni), **Where** (rete), **Who** (persone), **When** (tempo), **Why** (motivazioni);
- righe: le prospettive, da **Executive** (contesto) a **Business Management**, **Architect**, **Engineer**, **Technician**, fino all'**Enterprise** (istanze reali).

Altri framework citati: **TOGAF** (con il metodo ADM) e **DoDAF**.

## Deliverable principali

1. **Modello dei dati d'impresa** (*Enterprise Data Model*, EDM): modello olistico, indipendente da applicazioni, con i concetti principali (soggetti), le loro relazioni e le regole di business. Si compone di modello per aree soggetto, concettuale, logico e talvolta fisico.
2. **Progetto dei flussi di dati** (*Data Flow Design*): definisce i requisiti e il disegno di archivi e flussi di dati. Si rappresenta con:
   - **matrici** (ad esempio dati × processi o dati × applicazioni, con operazioni **CRUD**: *Create, Read, Update, Delete*);
   - **diagrammi** di flusso dei dati tra sistemi.
3. Standard, principi e **roadmap** architetturali.

## Attività principali

1. **Definire la pratica** di architettura: ruoli, processi, allineamento con l'architettura d'impresa e con i progetti.
2. **Sviluppare la roadmap** a partire dallo stato attuale e da quello desiderato.
3. **Gestire i requisiti** dell'impresa nei progetti: definire l'ambito, gli standard, verificare che le soluzioni seguano l'architettura.
4. Integrare l'architettura con lo sviluppo: revisioni (*architecture reviews*), approvazioni, gestione delle eccezioni.

## Tipi di architettura

- **Approccio per progetti**: l'architettura emerge progetto per progetto, con rischio di silos.
- **Approccio d'impresa**: una visione comune e un modello d'impresa che i progetti adottano e arricchiscono.
- Architetture di **flussi**: batch, near real-time, event-driven, **hub-and-spoke**, *publish and subscribe*, *service-oriented* (SOA).

## Fattori di successo

- **Allineamento con il business** e sponsorship;
- **governance** dell'architettura (un comitato che approva gli standard);
- architetture **comunicate** e usate, non solo documentate;
- metriche: conformità agli standard, adozione del modello d'impresa, riduzione dei sistemi ridondanti, valore delle iniziative abilitate.

## Architetti

L'**architetto dei dati d'impresa** cura i modelli e gli standard a livello di organizzazione; gli architetti di soluzione e di progetto applicano l'architettura ai singoli progetti. Lavorano a stretto contatto con la governance e con i data steward.
