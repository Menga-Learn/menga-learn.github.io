Proteggere i dati in Power BI significa decidere **chi vede quali item** e **quali righe** di dati, e classificare i contenuti sensibili.

## Accesso agli item

- I **ruoli del workspace** danno accesso a tutto il contenuto del workspace.
- La **condivisione** di un singolo report o dashboard dà accesso solo a quell'item (con l'opzione di consentire la ricondivisione o la creazione di contenuti).
- L'**app** dà accesso ai contenuti pubblicati per la sua audience.

## Permessi sul modello semantico

| Permesso | Consente di |
| --- | --- |
| **Read** | Visualizzare i report che usano il modello |
| **Build** | Creare nuovi report sul modello, usare *Analizza in Excel*, connettersi da Desktop |
| **Reshare** | Condividere il modello con altri |
| **Write** | Modificare il modello e le sue impostazioni |

> Un analista di un altro team vuole creare il proprio report partendo dal tuo modello: gli serve il permesso **Build**, non un ruolo nel tuo workspace.

## Sicurezza a livello di riga (RLS)

La **RLS** filtra le righe che ogni utente può vedere. Si definisce in Power BI Desktop (*Modellazione › Gestisci ruoli*) con espressioni DAX che restituiscono VERO/FALSO per ogni riga.

**RLS statica**: un ruolo per valore.

```dax
-- ruolo "Nord"
[Regione] = "Nord"
```

**RLS dinamica**: un solo ruolo che legge l'utente connesso.

```dax
-- sulla tabella Venditori
[Email] = USERPRINCIPALNAME ()
```

Il filtro sulla dimensione si propaga ai fatti attraverso le relazioni. Se la mappatura utente → aree è molti-a-molti, si usa una tabella di sicurezza dedicata e una relazione che filtri nella direzione giusta (con l'opzione *Applica il filtro di sicurezza in entrambe le direzioni* se necessario).

In Desktop puoi verificare il risultato con **Visualizza come** (scegliendo un ruolo e, per la RLS dinamica, un altro utente).

## Assegnare i membri ai ruoli

Dopo la pubblicazione, nel servizio vai su **Sicurezza** del modello semantico e aggiungi utenti o, meglio, **gruppi di sicurezza** a ciascun ruolo. Puoi anche usare *Testa come ruolo*.

> La RLS si applica a chi ha ruolo **Viewer** nel workspace (o accede tramite condivisione o app). **Admin, Member e Contributor** possono modificare il modello e quindi **non** sono soggetti alla RLS.

Più ruoli assegnati allo stesso utente si combinano in **unione**: l'utente vede le righe consentite da almeno uno dei suoi ruoli.

## Sicurezza a livello di oggetto

La **OLS** (object-level security) nasconde intere tabelle o colonne a un ruolo. Si configura con strumenti esterni come Tabular Editor, non dall'interfaccia di Desktop.

## Etichette di riservatezza

Le **etichette di riservatezza** di Microsoft Purview (Pubblico, Generale, Riservato, Altamente riservato) classificano report, modelli e dashboard. Si applicano in Desktop o nel servizio, possono essere **ereditate** dagli item a valle e **seguono i dati esportati** in Excel, PowerPoint e PDF, con le eventuali protezioni di crittografia.
