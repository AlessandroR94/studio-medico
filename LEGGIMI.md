# Sito dello studio medico – istruzioni

## Cosa c'è nella cartella

| File | A cosa serve |
|---|---|
| `index.html` | La pagina del sito (unica pagina con Chi sono, Prestazioni, Prenotazioni) |
| `css/stile.css` | Colori, caratteri, impaginazione e animazioni |
| `js/script.js` | Menu, animazioni, avviso del pulsante, finestra privacy |
| `img/` | Logo (scuro e bianco), foto della dottoressa, icone per il telefono, immagine per WhatsApp/Facebook, originali di logo e foto |
| `fonts/` | I caratteri del sito (DM Sans e Playfair Display), caricati dal sito stesso e non da Google |
| `manifest.webmanifest` | Icona quando il sito viene aggiunto alla schermata Home del telefono |
| `google-apps-script/` | Il vecchio sistema di prenotazione con Google Moduli: **non è più usato**, perché ora si prenota su MioDottore. È rimasto solo come riserva e si può cancellare |

Per vedere il sito sul computer basta fare doppio clic su `index.html`.

---

## 1. Personalizzare i testi

Apri `index.html` con un editor di testo (anche Blocco note) e cerca **`DA PERSONALIZZARE`**: in quei punti ci sono i testi ancora provvisori (nome dello studio, informativa privacy). Nome e specializzazione della dottoressa, prestazioni con i prezzi, contatti e giorni di visita sono già quelli definitivi.

- **Foto della dottoressa**: nel riquadro di "Chi sono" c'è `img/foto-dottoressa.jpg`, un ritaglio verticale e alleggerito della foto originale. Per cambiarla basta sostituire quel file con un'altra foto verticale (proporzioni 4:5, per esempio 720×900 pixel).
- **Prestazioni**: ogni scheda è un blocco `<li>…</li>` con icona, prezzo, nome e descrizione. Per aggiungerne una, copia un blocco intero e cambia i testi; per toglierne una, cancellalo. Se cambi un prezzo, aggiornalo anche su MioDottore.
- **Informativa privacy**: il testo si apre dal link "Privacy" in fondo alla pagina. Conviene farlo scrivere o controllare da un professionista.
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
- **Caratteri del sito**: sono nella cartella `fonts` e vengono caricati dal sito stesso, quindi i visitatori non contattano i server di Google. Sono gratuiti, con licenza SIL Open Font License (vedi `fonts/LICENZA.txt`).
- **Privacy**: il sito non raccoglie dati con moduli e non usa cookie; le prenotazioni avvengono su MioDottore, secondo la sua informativa. Un'informativa sul sito resta comunque consigliata.

## 4. Il sito online (GitHub Pages)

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
