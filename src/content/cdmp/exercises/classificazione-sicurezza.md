## Scenario

Una società di telemedicina conserva: anagrafiche dei pazienti, referti medici, dati delle carte di pagamento, statistiche aggregate anonime pubblicate sul sito, manuali interni per i medici. Sviluppatori esterni lavorano su copie del database di produzione. Alcuni ex dipendenti hanno ancora account attivi.

## Consegna

1. Assegna una classificazione di riservatezza e, dove serve, una categoria normativa a ogni tipo di dato.
2. Come proteggi i dati nelle copie usate dagli sviluppatori?
3. Quali rischi vedi e quali controlli proponi?
4. Come organizzi i permessi?

<!-- SOLUZIONE -->

1. | Dato | Riservatezza | Normativa |
   | --- | --- | --- |
   | Anagrafiche pazienti | Riservato | PII (GDPR) |
   | Referti medici | Riservato limitato | Dati sanitari (PHI, categorie particolari GDPR) |
   | Carte di pagamento | Riservato limitato | PCI-DSS (standard di settore) |
   | Statistiche anonime pubblicate | Generale / Pubblico | — |
   | Manuali interni | Uso interno | — |

2. **Mascheramento statico** (persistente) delle copie prima di consegnarle: sostituzione dei nomi, scambio (*shuffling*) degli indirizzi, varianza sulle date, annullamento dei numeri di carta. Le copie non devono essere reversibili. In alternativa dati di test sintetici.

3. **Account inattivi** di ex dipendenti → processo di uscita che disabilita gli account e revisioni periodiche degli accessi. **Abuso di privilegi** → privilegio minimo e separazione dei compiti. Dati di carte → crittografia o tokenizzazione. Audit e **monitoraggio** degli accessi ai referti.

4. Permessi assegnati a **ruoli** (medico, operatore, amministrazione, sviluppatore) e non ai singoli utenti; ogni utente riceve i ruoli necessari (*entitlement*), con revisione periodica da parte dei responsabili dei dati.
