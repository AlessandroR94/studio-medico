# Sito dello studio medico – istruzioni

## Cosa c'è nella cartella

| File | A cosa serve |
|---|---|
| `index.html` | La pagina del sito (unica pagina con Chi sono, Prestazioni, Prenotazioni) |
| `privacy.html` | La pagina "Privacy e cookie" con l'informativa, collegata dal piè di pagina |
| `css/stile.css` | Colori, caratteri, impaginazione e animazioni |
| `js/script.js` | Menu, animazioni, avviso del pulsante |
| `js/consenso.js` | Avviso sui cookie (oggi solo informativo, perché il sito non usa cookie) e banner per il consenso, pronto per quando servirà (vedi punto 4) |
| `img/` | Logo (scuro e bianco), foto della dottoressa, icone per il telefono, immagine per WhatsApp/Facebook, originali di logo e foto |
| `fonts/` | I caratteri del sito (DM Sans e Playfair Display), caricati dal sito stesso e non da Google, con il testo delle loro licenze |
| `manifest.webmanifest` | Icona quando il sito viene aggiunto alla schermata Home del telefono |
| `google-apps-script/` | Il vecchio sistema di prenotazione con Google Moduli: **non è più usato**, perché ora si prenota su MioDottore. È rimasto solo come riserva e si può cancellare |

Per vedere il sito sul computer basta fare doppio clic su `index.html`.

---

## 1. Personalizzare i testi

Apri `index.html` con un editor di testo (anche Blocco note) e cerca **`DA PERSONALIZZARE`**: in quei punti ci sono i testi ancora provvisori (nome dello studio). Nome e specializzazione della dottoressa, prestazioni con i prezzi, contatti e giorni di visita sono già quelli definitivi. In `privacy.html` cerca invece **`DA CONFERMARE`**: c'è il periodo di conservazione delle email, da far confermare alla dottoressa.

- **Foto della dottoressa**: nel riquadro di "Chi sono" c'è `img/foto-dottoressa.jpg`, un ritaglio verticale e alleggerito della foto originale. Per cambiarla basta sostituire quel file con un'altra foto verticale (proporzioni 4:5, per esempio 720×900 pixel).
- **Prestazioni**: ogni scheda è un blocco `<li>…</li>` con icona, prezzo, nome e descrizione. Per aggiungerne una, copia un blocco intero e cambia i testi; per toglierne una, cancellalo. Se cambi un prezzo, aggiornalo anche su MioDottore.
- **Informativa privacy**: è nella pagina `privacy.html`, che si apre dal link "Privacy e cookie" in fondo al sito (i vecchi link che finiscono con `#privacy` portano lì). Il testo è scritto apposta per questo sito, non copiato da altri. Va aggiornato se il sito inizia a usare servizi nuovi (moduli, mappe, video, statistiche, un altro hosting o un altro indirizzo email): in quel caso cambia anche la data "Ultimo aggiornamento" in alto. Una verifica da parte di un professionista resta consigliata.
- **Orari nel piè di pagina**: devono coincidere con quelli dell'agenda di MioDottore.

---

## 2. Collegare il pulsante "Prenota qui" a MioDottore

Il pulsante **Prenota qui** apre la pagina della dottoressa su MioDottore, dove il paziente sceglie giorno e orario e prenota. Agenda, conferme, promemoria, spostamenti e annullamenti sono gestiti da MioDottore.

### A. Controlla che su MioDottore si possa prenotare online

1. Vai su <https://www.miodottore.it>, premi **Login** in alto e accedi con l'email e la password del profilo della dottoressa.
2. Nel menu a sinistra apri **Il mio profilo** e controlla che indirizzo dello studio, prestazioni e prezzi siano giusti.
3. Nell'agenda di MioDottore imposta i giorni e gli orari in cui accetti prenotazioni online: sono quelli che vedranno i pazienti.
4. Premi **Profilo pubblico** per vedere la pagina come la vede un paziente: deve comparire il calendario con gli orari prenotabili.

Se il calendario non compare, la prenotazione online non è attiva. Secondo i materiali di MioDottore l'agenda online prenotabile fa parte dei piani a pagamento (per esempio Premium): in quel caso conviene chiedere all'assistenza di MioDottore come attivarla.

### B. Copia il link

Mentre sei sul **Profilo pubblico**, copia l'indirizzo dalla barra del browser. Di solito ha questa forma:

`https://www.miodottore.it/nome-cognome/specializzazione/citta`

Per controllarlo, aprilo in una finestra in incognito (dove non sei collegato): deve comparire il profilo con il calendario degli orari.

### C. Il link nel sito

Il pulsante usa già il profilo pubblico della dottoressa: <https://www.miodottore.it/profilo/anna-tortora2>.

Se un giorno l'indirizzo cambiasse, apri `index.html`, cerca `miodottore.it` e sostituisci il vecchio indirizzo con quello nuovo. Se il link venisse cancellato per errore, il pulsante mostrerebbe l'avviso "La prenotazione online non è ancora collegata" invece di una pagina di errore.

> Sul telefono MioDottore può mostrare prima un invito a scaricare la sua app: il paziente può premere "Continua sul browser" e prenotare comunque dalla pagina.

> **Pulsante ufficiale di MioDottore (facoltativo).** MioDottore offre anche un "pulsante di prenotazione" da installare sui siti esterni, compreso in alcuni piani. Se ve ne fornisce il codice, si può usare al posto del semplice link.

---

## 3. Cose da sapere

- **Orari**: quelli scritti nel piè di pagina del sito vanno tenuti allineati con l'agenda di MioDottore.
- **Caratteri del sito**: sono nella cartella `fonts` e vengono caricati dal sito stesso, quindi i visitatori non contattano i server di Google. Sono gratuiti, con licenza SIL Open Font License: il testo completo delle licenze è in `fonts/OFL-DM-Sans.txt` e `fonts/OFL-Playfair-Display.txt` e deve restare accanto ai file dei caratteri. Se un giorno si aggiunge un carattere nuovo, va scaricato e messo nella cartella `fonts` allo stesso modo, mai collegato a `fonts.googleapis.com`.
- **Privacy**: il sito non raccoglie dati con moduli e non usa cookie; le prenotazioni avvengono su MioDottore, secondo la sua informativa. L'informativa del sito è in `privacy.html`.
- **Cookie**: oggi il sito non installa cookie né altri strumenti di tracciamento, quindi per legge non serve chiedere il consenso. Alla prima visita compare solo un avviso informativo, senza nulla da accettare. Il banner per il consenso è già pronto in `js/consenso.js` e si accende da solo appena una pagina contiene un contenuto che lo richiede. Vedi il punto 4.

---

## 4. Banner dei cookie

Il banner (`js/consenso.js`) segue le Linee guida cookie del Garante privacy: la **X** chiude l'avviso senza dare il consenso e la scelta viene ricordata, **Rifiuta** e **Accetta tutti** hanno la stessa evidenza, **Personalizza** permette di scegliere servizio per servizio con le caselle vuote in partenza, la scelta vale 6 mesi e il link **Preferenze cookie** in fondo alla pagina permette di cambiarla.

Oggi il sito non usa nulla che richieda il consenso, quindi al posto del banner compare solo un **avviso informativo** ("Niente cookie su questo sito"): si chiude con la X e non ricompare per 6 mesi, perché il browser ricorda la chiusura (un'informazione tecnica, già spiegata al punto 7 di `privacy.html`). Per toglierlo, in `js/consenso.js` metti `var MOSTRA_AVVISO_SENZA_COOKIE = false;` e cancella da `privacy.html` il paragrafo che parla dell'avviso.

Se un giorno vuoi aggiungere, per esempio, la mappa di Google dello studio:

1. Su Google Maps cerca l'indirizzo dello studio, premi **Condividi → Incorpora una mappa** e copia solo l'indirizzo che c'è dentro `src="..."`.
2. In `index.html` inserisci la mappa così, con `data-src` al posto di `src`:

   ```html
   <iframe data-consenso="mappe" data-src="INDIRIZZO-COPIATO"
           title="Mappa dello studio" height="400" loading="lazy" style="width:100%; border:0"
           data-alternativa="https://www.google.com/maps/search/?api=1&query=Via+Salvatore+Calenda+101+Salerno"
           data-alternativa-testo="Apri in Google Maps"></iframe>
   ```

3. In `js/consenso.js` scrivi la categoria nell'elenco: `var CATEGORIE_IN_USO = ['mappe'];`
4. Aggiorna `privacy.html` (punto 7, "Cookie e strumenti di tracciamento", e la data in alto): va scritto che la mappa è un servizio di Google e si carica solo con il consenso.

Finché il visitatore non accetta, al posto della mappa compare un riquadro con il pulsante "Attiva mappe" e il link per aprirla in Google Maps, e il sito non si collega a Google. Le categorie già previste sono `mappe`, `video` e `statistiche`; per un servizio diverso si aggiunge una voce in `CATEGORIE`, sempre in `js/consenso.js`.

---

## 5. Il sito online (GitHub Pages)

Il sito è pubblicato con GitHub Pages, dal repository `AlessandroR94/studio-medico`, all'indirizzo:

<https://www.annatortorainternista.it/>

Il dominio `annatortorainternista.it` è registrato su Aruba. Il file `CNAME` del repository dice a GitHub di usare questo dominio: non va cancellato.

- **Aggiornarlo**: dopo ogni modifica salvata con git, premi **Push origin** in GitHub Desktop. Entro un paio di minuti il sito online si aggiorna da solo.
- **Cosa va online**: tutto il contenuto del repository. La foto originale `img/foto dottoressa.jpeg` (sull'attestato appeso a sinistra si leggono dati personali) e la cartella `google-apps-script` sono escluse dal file `.gitignore`, quindi non vengono mai caricate.
- **Come è stato attivato** (una volta sola, su github.com): nel repository, *Settings → General → Danger Zone → Change repository visibility → Make public*; poi *Settings → Pages → Source: Deploy from a branch → Branch: main, cartella / (root) → Save*.
- **Attenzione**: se l'account GitHub ha già un dominio personale collegato al suo sito principale, GitHub sposta anche questo sito sotto quel dominio. Per questo il sito dello studio deve avere un dominio suo.

### Come si collega un dominio proprio (già fatto per annatortorainternista.it)

1. **Compra il dominio** da un registrar (per esempio Aruba, Register.it o OVHcloud).
2. **Imposta i DNS** nel pannello del registrar (su Aruba: *admin.aruba.it → Dominio → Gestione DNS e Name Server*), modificando o cancellando i record già presenti per il dominio e per `www`, che di solito puntano alla pagina predefinita del registrar. `@` indica il dominio senza `www`: su Aruba il campo *Host* va lasciato vuoto.

   | Tipo | Nome | Valore |
   |---|---|---|
   | CNAME | `www` | `alessandror94.github.io` |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |

3. **Su GitHub**: repository `studio-medico` → *Settings → Pages → Custom domain*, scrivi `www.nomedominio.it` e premi *Save*. Quando compare il controllo DNS riuscito, spunta **Enforce HTTPS**: il certificato può richiedere da pochi minuti a 24 ore.
4. GitHub aggiunge da solo al repository un file `CNAME`: in GitHub Desktop premi **Fetch origin** e poi **Pull origin**, così la copia sul PC resta allineata.
5. In `index.html` aggiorna gli indirizzi `og:url` e `og:image` con il nuovo dominio.

Consigliato: verifica il dominio anche nelle impostazioni dell'account GitHub (*foto del profilo → Settings → Pages → Add a domain*), così nessun altro può usarlo su GitHub.
