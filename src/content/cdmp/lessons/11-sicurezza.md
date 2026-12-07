La **sicurezza dei dati** (*Data Security*) comprende pianificazione, sviluppo ed esecuzione di politiche e procedure per **autenticare, autorizzare, consentire l'accesso e verificare** (*audit*) l'uso di dati e informazioni.

## Obiettivi e principi

- abilitare l'accesso **appropriato** e impedire quello non appropriato;
- rispettare le **normative** e le politiche di privacy e riservatezza;
- proteggere le esigenze di privacy degli **stakeholder**.

Il DMBOK riassume le esigenze di sicurezza in quattro **"A"**: **Access** (accesso), **Audit** (verifica), **Authentication** (autenticazione), **Authorization** (autorizzazione), a cui si aggiunge **Entitlement** (la somma dei diritti di un utente).

## Requisiti di sicurezza: da dove vengono

1. **Stakeholder**: privacy dei clienti, pazienti, dipendenti.
2. **Normative** governative: GDPR, HIPAA, SOX, PCI-DSS (quest'ultimo è uno **standard di settore** contrattuale).
3. **Interessi di business legittimi**: proprietà intellettuale, segreti industriali.
4. **Accesso legittimo**: chi ha bisogno di quali dati per il proprio ruolo.
5. **Obblighi contrattuali**.

## Concetti chiave

- **Triade CIA**: *Confidentiality* (riservatezza), *Integrity* (integrità), *Availability* (disponibilità).
- **Principio del privilegio minimo** (*least privilege*) e **separazione dei compiti**.
- **Classificazione della riservatezza** (*confidentiality*): Generale/Pubblico, Uso interno, Riservato, Riservato limitato, Registrato (*registered*).
- **Classificazione normativa** (*regulatory*): PII, dati finanziari, sanitari (PHI), dati di carte di pagamento (PCI) e così via.
- **Crittografia**: hash (MD5, SHA), chiave privata (simmetrica: la stessa chiave cifra e decifra, es. AES), chiave pubblica (asimmetrica, es. RSA).
- **Offuscamento e mascheramento**: **statico** (i dati vengono modificati in modo permanente, persistente in copia) o **dinamico** (i dati sono mascherati al momento della lettura). Tecniche: sostituzione, scambio (*shuffling*), varianza, annullamento, crittografia, randomizzazione.
- **Monitoraggio**: attivo (blocca in tempo reale) e passivo (registra modifiche e confronta con lo stato atteso).

## Minacce e rischi

- **Abuso di privilegi** eccessivi o legittimi, **account inattivi** non disabilitati;
- **malware**, **phishing** e **ingegneria sociale**;
- **SQL injection**, password predefinite, backup non protetti;
- **hacking** e attacchi interni (*insider threat*).

## Attività principali

1. Individuare i **requisiti** di sicurezza.
2. Definire le **politiche** di sicurezza (aziendali, IT, dei dati).
3. Definire gli **standard**: livelli di riservatezza, categorie normative, ruoli di sicurezza.
4. **Valutare i rischi** attuali.
5. **Implementare controlli e procedure**: gestione degli utenti e dei gruppi, password, ruoli, permessi (l'assegnazione ai **ruoli** e non ai singoli utenti semplifica la gestione), monitoraggio, gestione delle classificazioni, sicurezza nell'outsourcing e nel cloud (responsabilità condivisa).

## Sicurezza e architettura

Il DMBOK ricorda che la sicurezza va progettata **fin dall'inizio** (*security by design*) e che la gestione dei metadati di sicurezza (classificazioni, permessi) è fondamentale per applicarla in modo coerente.
