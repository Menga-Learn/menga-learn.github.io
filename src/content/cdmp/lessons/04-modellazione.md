La **modellazione dei dati** (*Data Modeling and Design*) è il processo di scoprire, analizzare e definire i requisiti di dati e rappresentarli in un **modello**. Il modello è uno strumento di comunicazione tra business e IT e documenta la struttura e le regole dei dati.

## I livelli del modello

| Livello | Contenuto | Per chi |
| --- | --- | --- |
| **Concettuale** (*Conceptual*) | Concetti di business principali e relazioni, senza dettagli | Business |
| **Logico** (*Logical*) | Entità, attributi, chiavi, relazioni dettagliate; indipendente dalla tecnologia | Analisti e architetti |
| **Fisico** (*Physical*) | Tabelle, colonne, tipi di dati, indici, partizioni per una tecnologia specifica | Sviluppatori e DBA |

Esiste anche il **modello canonico**, una struttura condivisa usata per lo scambio di dati tra sistemi.

## Componenti

- **Entità**: una cosa di cui l'organizzazione raccoglie informazioni (cliente, ordine). Un'istanza è una riga.
- **Attributi**: proprietà di un'entità. Un **dominio** è l'insieme dei valori ammessi per un attributo.
- **Relazioni**: associazioni tra entità, con **cardinalità** (uno, molti) e **opzionalità** (zero o uno almeno). Le relazioni possono essere unarie (ricorsive), binarie o ternarie.
- **Chiavi**: **candidata** (identifica univocamente), **primaria** (la candidata scelta), **alternativa**, **surrogata** (identificatore senza significato di business, generato dal sistema), **naturale** o di business, **composta**, **esterna** (*foreign key*).
- **Entità dipendente** (o debole): la sua chiave include quella di un'altra entità; **indipendente** se si identifica da sola.

## Schemi di modellazione

- **Relazionale** (Codd): elimina la ridondanza; notazioni Information Engineering (*crow's foot*), IDEF1X, Barker.
- **Dimensionale** (Kimball): fatti e dimensioni per l'analisi; schema a stella e a fiocco di neve.
- **Orientato agli oggetti** (UML), **basato su fatti** (ORM, FCO-IM), **Data Vault** (hub, link, satelliti), **Anchor Modeling**.
- **NoSQL**: documenti, chiave-valore, colonne, grafi.

## Normalizzazione

La normalizzazione applica regole per ridurre ridondanza e anomalie:

- **1NF**: valori atomici, nessun gruppo ripetuto, chiave primaria.
- **2NF**: 1NF e ogni attributo non chiave dipende dall'**intera** chiave primaria (nessuna dipendenza parziale).
- **3NF**: 2NF e nessuna dipendenza **transitiva** (un attributo non chiave non dipende da un altro attributo non chiave).
- **BCNF**, 4NF, 5NF: forme più rigorose, meno usate.

> Una frase per ricordarlo: ogni attributo dipende "dalla chiave, dall'intera chiave e da nient'altro che la chiave".

La **denormalizzazione** introduce ridondanza controllata per migliorare le prestazioni di lettura (tipico nei data warehouse). L'**astrazione** generalizza (supertipi e sottotipi) per gestire requisiti futuri.

## Ingegneria diretta e inversa

- **Forward engineering**: dai requisiti al concettuale, al logico, al fisico.
- **Reverse engineering**: dal database esistente a un modello che lo documenta.

## Qualità dei modelli

Un buon modello è valutato con criteri come completezza, correttezza, coerenza con gli standard di denominazione, leggibilità e riuso. Le **revisioni dei modelli** (*model reviews*) con una scorecard sono una pratica consigliata. I modelli si gestiscono con **controllo di versione** e i loro metadati confluiscono nel repository dei metadati.
