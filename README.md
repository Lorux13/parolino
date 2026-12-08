# Parolino — Impara l'Italiano con Voce e Immagini 🇮🇹 🇩🇰

Web app didattica progettata per un bambino bilingue di **7 anni** (papà italiano, mamma danese) che **non legge ancora** e impara l'italiano in modo naturale attraverso **illustrazioni vettoriali, scomposizione sillabica sonora, pronuncia vocale gentile e costruzione visiva delle frasi**.

## Avvio rapido (PC e Tablet / iPad)

1. Apri il terminale nella cartella del progetto ed esegui:
   ```bash
   npm.cmd run dev
   ```
2. **Su Computer**: apri l'indirizzo locale mostrato (es. `http://localhost:5173`).
3. **Su iPad / Tablet in casa**: grazie a `host: true`, il terminale mostrerà anche un indirizzo `Network` (es. `http://192.168.1.x:5173`) apribile direttamente da Safari/Chrome sul tablet collegato allo stesso Wi-Fi.

## Moduli inclusi

1. **Ascolta e Ripeti (`WordStudio`)**:
   - Illustrazioni vettoriali originali organizzate in 4 temi (*Famiglia e Casa*, *Animali Amici*, *Buon Cibo*, *Giochi e Mondo*).
   - Badge colorati per il genere grammaticale (`IL` azzurro, `LA` corallo, `L'` viola) + barra interattiva delle **sillabe sonore**.
   - Doppia velocità d'ascolto (**Normale** e **Tartaruga Lenta**) + **Studio Microfono** con equalizzatore dal vivo, feedback vocale gentile (mai punitivo) e riascolto della propria voce a confronto con l'italiano.
2. **Pezzi di Parole (`SyllableBuilder`)**:
   - **Passi Sonori**: tocca i mattoncini sonori in sequenza per sentire come le sillabe si fondono nella parola.
   - **Sfida d'Orecchio**: pensato per chi non sa leggere — ogni mattoncino ha un tasto altoparlante per ascoltarne il suono prima di inserirlo nella parola.
3. **Forma la Frase (`SentenceBuilder`)**:
   - Metodo visivo a 3 colori: **1 · CHI? (Blu)** + **2 · AZIONE (Ambra)** + **3 · COSA? (Verde)**.
   - Include sia **Ascolta e Costruisci** (12 sfide progressive con lettura karaoke sincronizzata blocco per blocco) sia **Crea Libero** per inventare frasi divertenti e provare a ripeterle col microfono.
4. **Area Genitori Bilingue 🇮🇹 Italiano / 🇩🇰 Dansk (`ParentDashboard`)**:
   - Protetta da un semplice filtro matematico per adulti.
   - Interfaccia commutabile in un clic tra **Italiano (Papà)** e **Dansk (Mor)** con traduzione danese di tutto il vocabolario.
   - **Studio "Voce del Papà"**: permette al papà di registrare la propria voce reale per qualsiasi parola (salvata in locale su IndexedDB).
   - Scelta visualizzazione testo: `STAMPATELLO MAIUSCOLO` (ideale a 7 anni), `minuscolo`, oppure `Solo Immagini + Voce (Zero testo)`.
   - Aggiunta di **Parole di Famiglia personalizzate** con caricamento foto.
