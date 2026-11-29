Pubblicare un report è solo l'inizio: nel **servizio Power BI** organizzi i contenuti nei workspace e li distribuisci alle persone giuste.

## Workspace e ruoli

Un **workspace** è uno spazio di collaborazione che contiene report, modelli semantici, dashboard, dataflow. I ruoli:

| Ruolo | Cosa può fare |
| --- | --- |
| **Admin** | Tutto, incluso eliminare il workspace e aggiungere altri Admin |
| **Member** | Pubblicare, modificare, condividere item, gestire l'app, aggiungere utenti fino a Member |
| **Contributor** | Creare, modificare ed eliminare contenuti; non condivide né gestisce accessi (può aggiornare l'app solo se l'Admin lo consente) |
| **Viewer** | Solo visualizzare e interagire con i contenuti |

> Assegna i ruoli a **gruppi** (di sicurezza o Microsoft 365) invece che a singoli utenti: è più facile da mantenere.

Le funzionalità avanzate (app per molti utenti, report di grandi dimensioni) dipendono dalla **licenza**: con *Pro* ogni utente che crea o consuma contenuti deve avere una licenza; con una capacità **Premium per utente** o **Fabric F64 o superiore**, i *Viewer* possono consumare senza licenza Pro.

## Pubblicare e aggiornare

Da Power BI Desktop, **Pubblica** invia il file al workspace: crea (o sostituisce) un **report** e un **modello semantico**. Ripubblicare un file con lo stesso nome sovrascrive i contenuti mantenendo le impostazioni del modello nel servizio. Puoi anche caricare file `.pbix`, cartelle di lavoro Excel e report impaginati.

## Dashboard

Un **dashboard** è una pagina singola del servizio composta da **riquadri** aggiunti con *Aggiungi al dashboard* da uno o più report. I riquadri rimandano ai report di origine. Puoi aggiungere un'intera pagina come riquadro **dinamico**, impostare un **tema** e una vista per dispositivi mobili.

## Distribuire i contenuti

| Metodo | Quando usarlo |
| --- | --- |
| **App del workspace** | Distribuire un insieme curato di report a un pubblico ampio, con navigazione e **audience** diverse |
| **Condivisione** di un singolo item | Pochi destinatari, accesso puntuale |
| **Workspace** (ruolo Viewer) | Collaboratori che devono vedere tutti i contenuti |
| **Incorporamento** in Teams, SharePoint o un sito | Portare il report dove gli utenti lavorano già |
| **Pubblica sul Web** | Solo dati **pubblici**: chiunque abbia il link vede il report, senza autenticazione |

L'**app** è un pacchetto separato: le modifiche nel workspace diventano visibili agli utenti solo dopo **Aggiorna app**. Con le **audience** mostri sezioni diverse dell'app a gruppi diversi.

## Sottoscrizioni e avvisi

- Una **sottoscrizione** invia per email un'istantanea di una pagina di report o di un dashboard con cadenza (giornaliera, settimanale, dopo il refresh). Puoi sottoscrivere anche altri utenti se hai i permessi.
- Un **avviso sui dati** si imposta su un riquadro di dashboard di tipo scheda, KPI o misuratore: ti avvisa quando il valore supera una soglia.

## Approvazione: promosso e certificato

- **Promosso**: chiunque possa modificare l'item segnala che è pronto per essere riutilizzato.
- **Certificato**: solo i revisori autorizzati dall'amministratore del tenant possono applicarlo; indica contenuti ufficiali e affidabili.
- **Dati master**: identifica le fonti di riferimento ufficiali per i dati principali.
