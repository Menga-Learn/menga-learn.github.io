Ogni report Power BI parte da una **connessione ai dati**. Prima di trasformare qualsiasi cosa devi decidere *da dove* leggere e *come* il modello conserverà i dati.

## Le origini più comuni

- **File**: Excel, CSV, cartelle di file (connettore *Cartella* o *Cartella SharePoint* per combinare molti file con la stessa struttura).
- **Database**: SQL Server, Azure SQL, Oracle, PostgreSQL, warehouse e lakehouse di Fabric.
- **Servizi online**: SharePoint Online, Dataverse, Salesforce, API web.
- **Modelli semantici di Power BI** già pubblicati: invece di ricreare il modello, ti colleghi a quello condiviso e costruisci solo il report (*connessione dinamica*, live connection).

> Se un modello certificato contiene già le misure di cui hai bisogno, **riutilizzalo**: eviti duplicazioni, refresh in più e numeri diversi tra report.

## Import, DirectQuery e modelli compositi

| Modalità | Dove stanno i dati | Pro | Contro |
| --- | --- | --- | --- |
| **Import** | Copiati e compressi nel modello | Massime prestazioni, tutto il DAX e Power Query | Dati aggiornati solo al refresh, limiti di dimensione |
| **DirectQuery** | Restano nella sorgente | Dati sempre aggiornati, volumi enormi | Ogni visual interroga la sorgente: più lento, alcune trasformazioni non sono disponibili |
| **Composito** | Alcune tabelle Import, altre DirectQuery | Equilibrio tra freschezza e velocità | Più complesso da progettare |

Regola pratica: parti da **Import**. Scegli **DirectQuery** quando servono dati quasi in tempo reale, i volumi non stanno in memoria o regole aziendali impongono che i dati non lascino la sorgente.

## Credenziali e livelli di privacy

In *File › Opzioni e impostazioni › Impostazioni origine dati* puoi modificare per ogni origine:

- le **credenziali** (Windows, database, account organizzativo, anonimo);
- il **percorso** (ad esempio quando un file viene spostato);
- il **livello di privacy**: *Privato*, *Organizzativo*, *Pubblico*.

I livelli di privacy servono al motore di Power Query per evitare che dati di un'origine vengano inviati a un'altra durante una combinazione (ad esempio un filtro su un database costruito con valori presi da un file privato). Un'origine **Privata** non viene mai combinata con le altre; **Organizzativa** può essere combinata con altre origini organizzative.

> Errore tipico: *"Formula.Firewall: la query fa riferimento ad altre query..."*. Si risolve impostando correttamente i livelli di privacy oppure ristrutturando le query.

## Parametri

I **parametri** di Power Query rendono le query riutilizzabili: nome del server, database, percorso di una cartella, data di inizio. Si creano in *Gestisci parametri* e si usano al posto dei valori fissi.

```powerquery
let
    Origine = Sql.Database(NomeServer, NomeDatabase),
    Vendite = Origine{[Schema = "dbo", Item = "Vendite"]}[Data]
in
    Vendite
```

Nel servizio Power BI i parametri si modificano dalle impostazioni del modello semantico, senza ripubblicare il file: ottimo per passare da un database di test a uno di produzione.
