## Scenario

Il team BI di una catena di negozi ha pronto un modello semantico e quattro report (Vendite, Magazzino, Personale, Direzione). Il modello legge da un SQL Server nella sede centrale. Requisiti:

1. 300 capi negozio devono vedere Vendite e Magazzino; 10 dirigenti devono vedere tutti i report, Direzione compreso.
2. Gli sviluppatori modificano i report senza che gli utenti vedano le modifiche finché non sono pronte.
3. I dati devono essere aggiornati ogni mattina alle 6:00.
4. Il responsabile acquisti vuole ricevere ogni lunedì per email la pagina "Rotture di stock" e un avviso quando le rotture superano 50.
5. Gli analisti finanziari di un altro team vogliono creare report propri e tabelle pivot in Excel sullo stesso modello.
6. Il modello è la fonte ufficiale dei dati di vendita.

## Consegna

Per ogni requisito indica la soluzione nel servizio Power BI.

<!-- SOLUZIONE -->

1. **App del workspace** con due **audience**: *Negozi* (Vendite, Magazzino) assegnata al gruppo dei capi negozio e *Dirigenti* (tutti i report). Con 300 consumatori serve una licenza Pro per ciascuno oppure una capacità **Premium/Fabric F64 o superiore**, che consente ai Viewer di consumare senza Pro.
2. Gli sviluppatori lavorano nel **workspace** con ruolo **Member** o **Contributor**; gli utenti vedono solo l'app, che cambia solo quando si esegue **Aggiorna app**.
3. **Gateway dati locale** (modalità standard) nella rete aziendale, con una connessione al SQL Server. Nelle impostazioni del modello semantico associ la connessione del gateway e configuri l'**aggiornamento pianificato** giornaliero alle 6:00 (nel fuso orario corretto) con notifiche di errore al team BI.
4. **Sottoscrizione** settimanale (lunedì) alla pagina "Rotture di stock" per il responsabile acquisti. Per l'avviso: aggiungi una scheda con la misura `Rotture di stock` a un **dashboard** e crea un **avviso sui dati** sul riquadro con soglia 50 (gli avvisi funzionano su riquadri scheda, KPI e misuratore).
5. Concedi al gruppo degli analisti il permesso **Build** sul modello semantico: possono creare report in Desktop con connessione dinamica e usare **Analizza in Excel**, senza ruolo nel workspace.
6. Chiedi a un revisore autorizzato di **certificare** il modello (gli autori possono solo promuoverlo). Il modello certificato compare in evidenza nel catalogo dei dati.
