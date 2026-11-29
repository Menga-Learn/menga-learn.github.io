## Scenario

Il modello delle vendite contiene:

- `Vendite (IdArea, IdProdotto, Data, Importo)`
- `Area (IdArea, NomeArea, Regione)`
- `Responsabili (Email, IdArea)` – un responsabile può seguire più aree, e un'area può avere più responsabili.

Requisiti:

1. Ogni responsabile vede solo le vendite delle **proprie** aree.
2. I direttori regionali (gruppo di sicurezza *Direttori Nord*) vedono tutte le aree della regione **Nord**.
3. Il team BI deve poter testare la sicurezza prima del rilascio.

## Consegna

Definisci i ruoli e le espressioni DAX, le relazioni necessarie e i passaggi nel servizio Power BI.

<!-- SOLUZIONE -->

### Modello

~~~
Responsabili (*) ──► (1) Area (1) ──► (*) Vendite
~~~

La relazione tra `Responsabili[IdArea]` e `Area[IdArea]` deve far passare il filtro **da Responsabili verso Area**: impostala con direzione **entrambe** e attiva *Applica il filtro di sicurezza in entrambe le direzioni*. `Responsabili` va nascosta agli utenti.

### Ruoli

**Ruolo "Responsabile"** (RLS dinamica), filtro sulla tabella `Responsabili`:

~~~dax
[Email] = USERPRINCIPALNAME ()
~~~

Il filtro lascia solo le righe dell'utente connesso, passa ad `Area` e da lì a `Vendite`.

Alternativa senza filtro bidirezionale, con il filtro sulla tabella `Area`:

~~~dax
[IdArea]
    IN CALCULATETABLE (
        VALUES ( Responsabili[IdArea] ),
        Responsabili[Email] = USERPRINCIPALNAME ()
    )
~~~

**Ruolo "Regione Nord"** (RLS statica), filtro sulla tabella `Area`:

~~~dax
[Regione] = "Nord"
~~~

### Test e pubblicazione

1. In Desktop usa **Modellazione › Visualizza come**, scegli il ruolo *Responsabile* e indica *Altro utente* con l'email di un responsabile per controllare il risultato.
2. Pubblica, poi nel servizio apri **Sicurezza** del modello semantico: aggiungi il gruppo dei responsabili al ruolo *Responsabile* e il gruppo **Direttori Nord** al ruolo *Regione Nord*. Usa *Testa come ruolo* per una verifica finale.
3. Gli utenti devono accedere come **Viewer** (o tramite app o condivisione): Admin, Member e Contributor del workspace **non** sono soggetti alla RLS.

Se un utente appartiene a entrambi i ruoli, vede l'**unione** delle righe consentite.
