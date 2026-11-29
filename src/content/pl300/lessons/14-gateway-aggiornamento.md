Un modello Import è una **copia** dei dati: per restare aggiornato deve essere aggiornato (refresh) nel servizio. Se i dati sono dentro la rete aziendale, serve un **gateway**.

## Quando serve un gateway

Il **gateway dati locale** (on-premises data gateway) è un software installato su un server della rete aziendale che fa da ponte tra il servizio Power BI nel cloud e le origini interne.

| Origine | Serve il gateway? |
| --- | --- |
| SQL Server nella rete aziendale | **Sì** |
| File Excel su una cartella condivisa di rete (`\\server\dati`) | **Sì** |
| File su OneDrive for Business o SharePoint Online | No |
| Database Azure SQL, servizi cloud (Salesforce, Dataverse) | No (salvo reti virtuali private) |
| Lakehouse o warehouse di Fabric | No |

Il gateway serve sia per l'aggiornamento **Import** sia per le query **DirectQuery** verso origini locali. In *modalità personale* lo usa un solo utente e supporta solo Import; la *modalità standard* è quella per l'uso aziendale e condiviso.

Una **rete virtuale (VNet) data gateway** gestita da Microsoft serve invece per raggiungere origini Azure protette dentro reti virtuali, senza installare nulla.

## Configurare l'aggiornamento pianificato

Nelle impostazioni del **modello semantico** nel servizio:

1. **Connessione gateway**: associa il modello a un gateway e alle sue connessioni (origini dati configurate con le credenziali).
2. **Credenziali origine dati**: per le origini cloud si inseriscono direttamente.
3. **Aggiornamento pianificato**: frequenza giornaliera o settimanale, fuso orario, orari. Con una licenza Pro fino a **8 aggiornamenti al giorno**, con capacità Premium/Fabric fino a **48**.
4. **Notifiche di errore** al proprietario e ad altri contatti.

> Dopo **4 errori consecutivi** (o due mesi di inattività del modello) l'aggiornamento pianificato viene **disattivato** automaticamente.

## Altri tipi di aggiornamento

- **Aggiornamento su richiesta**: il pulsante *Aggiorna ora*.
- **Aggiornamento incrementale**: ricarica solo le partizioni recenti di una tabella grande. Si configura in Desktop con i parametri `RangeStart` e `RangeEnd` (tipo Data/ora) e richiede una sorgente che supporti il query folding.
- **DirectQuery e connessioni dinamiche** non richiedono il refresh dei dati; si imposta invece l'**aggiornamento automatico della pagina** per ricaricare i visual a intervalli.
- L'aggiornamento della **cache dei dashboard** avviene in automatico dopo il refresh del modello.

## Errori frequenti

- *Credenziali non valide*: aggiorna le credenziali nelle impostazioni del modello o nella connessione del gateway.
- *Gateway offline*: il server del gateway è spento o non raggiunge il servizio. Configurare un **cluster di gateway** dà alta disponibilità.
- *L'origine non è raggiungibile*: il percorso nel modello deve corrispondere **esattamente** a quello configurato nella connessione del gateway (nome server e database).
