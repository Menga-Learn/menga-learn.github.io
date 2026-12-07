I **metadati** sono "dati sui dati": descrivono quali dati possiede un'organizzazione, che cosa rappresentano, come sono classificati, da dove vengono, come si muovono e come vanno usati. La **gestione dei metadati** (*Metadata Management*) pianifica e controlla la loro raccolta e il loro uso.

## Tipi di metadati

| Tipo | Esempi |
| --- | --- |
| **Di business** (*Business*) | Definizioni e descrizioni, regole di business, glossario, valori ammessi, proprietari, livello di riservatezza |
| **Tecnici** (*Technical*) | Nomi di tabelle e colonne, tipi di dati, chiavi, indici, trasformazioni ETL, lignaggio, modelli fisici |
| **Operativi** (*Operational*) | Log di esecuzione dei job, conteggi di righe, errori, orari di aggiornamento, statistiche di uso, backup |

> Una tabella di conversione delle valute è un dato; il nome e il tipo della colonna che la contiene sono metadati tecnici; l'orario dell'ultimo caricamento è un metadato operativo.

## Perché servono

I metadati migliorano la fiducia nei dati, accelerano lo sviluppo, aiutano a capire l'impatto delle modifiche (**analisi d'impatto**), supportano la conformità normativa, riducono il rischio di usare dati sbagliati e permettono la condivisione della conoscenza.

## Lignaggio e analisi d'impatto

- Il **lignaggio** (*data lineage*) mostra l'origine dei dati e le trasformazioni subite fino a destinazione.
- L'**analisi d'impatto** (*impact analysis*) parte da un oggetto e mostra tutto ciò che verrebbe toccato da una sua modifica.

## Architetture dei metadati

- **Centralizzata**: un repository unico con copie dei metadati dalle varie fonti. Pro: alta disponibilità e prestazioni, query unificate. Contro: duplicazione e sincronizzazione.
- **Distribuita**: nessun repository persistente; le query interrogano le fonti in tempo reale. Pro: metadati sempre aggiornati. Contro: dipendenza dalla disponibilità delle fonti.
- **Ibrida**: repository centrale per una parte, accesso alle fonti per il resto.
- **Bidirezionale**: le modifiche nel repository tornano alle fonti.

## Strumenti

- **Repository dei metadati** e **catalogo dei dati** (*data catalog*);
- **glossario di business**: termini, definizioni, sinonimi, relazioni, steward;
- dizionari dei dati, strumenti di modellazione, ETL, BI e di qualità che producono metadati;
- **metamodello**: il modello dei dati che descrive i metadati stessi.

Gli standard (ad esempio **ISO/IEC 11179** per i registri dei metadati, **Common Warehouse Metamodel**, **Dublin Core** per le risorse descrittive) facilitano lo scambio.

## Attività principali

1. Definire la **strategia** dei metadati.
2. Capire i **requisiti** (aggiornamento, storia, sicurezza, accesso, qualità).
3. Definire l'**architettura** e il **metamodello**.
4. **Creare e mantenere** i metadati: integrarli dalle fonti, distribuirli, gestire i repository.
5. **Interrogare, riportare e analizzare** i metadati.

## Qualità e governance dei metadati

I metadati hanno bisogno di **steward** e di regole come i dati. Metriche tipiche: completezza del repository, numero di oggetti documentati, uso del catalogo, qualità delle definizioni, tempi di aggiornamento.
