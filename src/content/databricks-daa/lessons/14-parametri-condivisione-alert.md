## Parametri

I parametri rendono una query riutilizzabile. In Databricks SQL si scrivono come **marcatori con nome** `:nome`:

~~~sql
SELECT data_ordine, sum(importo) AS totale
FROM prod.vendite.ordini
WHERE regione = :regione
  AND data_ordine BETWEEN :data_inizio AND :data_fine
GROUP BY data_ordine;
~~~

- Nel **SQL editor** compare un campo per ogni parametro: si sceglie il tipo (stringa, numero, data, intervallo di date), un valore predefinito e si **prova** la query con valori diversi.
- In una **dashboard** il parametro si definisce nel dataset; poi un widget **filtro** sulla tela viene collegato al parametro. Il valore scelto dall'utente entra nella query.
- **Filtro sui campi** o **parametro**? Un filtro sui campi filtra il risultato già calcolato del dataset; un parametro cambia la **query** stessa (utile per tabelle grandi o logiche come "ultimi N giorni").
- I parametri sono valori, non testo concatenato: proteggono dall'iniezione SQL. Per un nome di tabella variabile si usa `IDENTIFIER(:tabella)`.

## Permessi e condivisione

| Permesso sulla dashboard | Cosa consente |
|---|---|
| **CAN VIEW** / **CAN RUN** | Vedere la dashboard pubblicata e usare i filtri |
| **CAN EDIT** | Modificare la bozza |
| **CAN MANAGE** | Tutto, compresi permessi ed eliminazione |

Alla pubblicazione scegli le **credenziali**:

- **credenziali incorporate** (*embed credentials*): i visualizzatori vedono i dati con i permessi di **chi ha pubblicato**, anche senza accesso diretto alle tabelle. Comodo per condividere con utenti dell'account esterni al workspace;
- **senza credenziali incorporate**: ogni visualizzatore usa **i propri permessi** (filtri di riga e maschere si applicano a lui).

Puoi condividere con utenti e gruppi, con tutti gli utenti dell'account tramite **link**, oppure **incorporare** (embed) la dashboard in un sito o un'applicazione esterna con un iframe.

## Aggiornamento pianificato

Dal menu **Schedule** della dashboard pubblicata crei una pianificazione (es. ogni giorno alle 7:00): i dataset vengono rieseguiti e la cache aggiornata, così chi apre la dashboard la trova pronta. Alla pianificazione puoi aggiungere **iscritti** (subscribers), che ricevono via email un'istantanea (PDF) della dashboard.

## Alert

Un **alert** esegue periodicamente una query e invia una **notifica** quando una condizione è vera.

1. Scrivi una query che restituisce il valore da controllare (es. `SELECT count(*) AS ordini_falliti FROM ... WHERE data = current_date()`).
2. Crea l'alert: colonna da valutare, **operatore** e **soglia** (`ordini_falliti > 10`).
3. Imposta la **pianificazione** dei controlli.
4. Scegli i **destinatari**: utenti via email oppure una **notification destination** (Slack, Microsoft Teams, PagerDuty, webhook) configurata da un amministratore.

Puoi personalizzare oggetto e testo della notifica e decidere se avvisare solo al cambio di stato o a ogni controllo.
