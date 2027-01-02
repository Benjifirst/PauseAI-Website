# PauseAI Österreich · Website

Website von **PauseAI Österreich**, der österreichischen Gruppe der internationalen Bewegung [PauseAI](https://pauseai.info).

Reines HTML, CSS und JavaScript, ohne Build-Schritt, Frameworks oder externe Abhängigkeiten. Optik: Wiener Jugendstil („Florahof“).

## Was wo liegt

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Über uns, Warum, Forderungen, Termine, Häufige Fragen, Mitmachen & Kontakt |
| `vorschlag.html`, `weiterlesen.html` | Eigene Seiten: unser Vorschlag, Lesestoff und Links |
| `mitglied-werden.html`, `js/formular.js` | Anmeldeformular von PauseAI Global (eingebettet von pauseai.info); das Skript passt die Höhe an und scrollt nach dem Absenden nach oben |
| `en/` | Englische Fassung: Startseite, `proposal.html`, `further-reading.html`, `become-a-member.html`. Änderungen an den deutschen Texten dort nachziehen |
| `js/inhalte.js` | **Hier pflegen:** Call-Link, WhatsApp, E-Mail, Termine |
| `js/main.js` | Logik: nächster Donnerstag-Call, Countdown, Terminliste |
| `js/zurueck.js` | „Zurück zur Startseite“ auf Unterseiten: kehrt an die vorherige Stelle zurück |
| `css/style.css` | Gestaltung |
| `impressum.html`, `datenschutz.html` | Rechtliches: Medieninhaber, Kontakt, Datenschutz |
| `.github/workflows/pages.yml` | Veröffentlicht die Seite bei jedem Push auf `main` |
| `assets/` | Logo, Icons, Vorschaubild für geteilte Links (`vorschau-startseite.jpg`), Protestfoto für den Kopf am Handy (`assets/fotos/`) |
| `fonts/PoiretOne-Regular.ttf`, `fonts/OFL.txt` | Titelschrift, lokal eingebunden (kein Google Fonts), mit Lizenztext |
| `404.html` | Fehlerseite für unbekannte Adressen |
| `robots.txt`, `sitemap.xml` | Für Suchmaschinen; neue Unterseiten in `sitemap.xml` ergänzen |

## Häufige Änderungen

Fast alles, was sich regelmäßig ändert, steht in **`js/inhalte.js`**. Dort reicht es, Text zu ändern, HTML muss man nicht anfassen.

### Neuen Termin eintragen

Unter `termine` einen Eintrag ergänzen:

```js
{ datum: '2026-12-03', beginn: '18:30', ende: '20:00', titel: 'Vortragsabend', untertitel: '…', ort: 'Wien, …', link: '' },
```

Optional: `bis` für mehrtägige Termine (gleiche Uhrzeit an jedem Tag) und `etikett` für ein Etikett beim Titel, z. B. `'Demonstrationsteilnahme'`. Unter `en` stehen die englischen Texte für `/en/`; was dort fehlt, erscheint auf Deutsch. Vergangene Termine verschwinden automatisch. Der wöchentliche Donnerstag-Call (19:00, Wiener Zeit) wird automatisch berechnet. Fällt ein Call aus, das Datum unter `wochenCall.ausfaelle` eintragen.

## Mitarbeiten

**Ohne Programmierkenntnisse (direkt auf GitHub):**
1. Datei auf GitHub öffnen, z. B. `js/inhalte.js`.
2. Auf das Stift-Symbol („Edit this file“) klicken und ändern.
3. Unten „Commit changes“ → am besten „Create a new branch … and start a pull request“ wählen, kurz beschreiben, was geändert wurde.
4. Jemand aus dem Team schaut drüber und übernimmt die Änderung.

**Lokal:**
```sh
git clone https://github.com/Benjifirst/PauseAI-Website.git
cd PauseAI-Website
git checkout -b mein-aenderungsname
# ändern, ansehen (siehe unten), dann:
git add .
git commit -m "Kurz beschreiben, was sich ändert"
git push -u origin mein-aenderungsname
```
Danach auf GitHub einen Pull Request öffnen.

Bitte keine privaten Daten (Telefonnummern, Privatadressen, Passwörter) ins Repository stellen. Fotos vorher verkleinern (ca. 1600 px breit) und die Metadaten entfernen, denn Handyfotos enthalten meist den GPS-Standort.

## Veröffentlichen

Jeder Push auf `main` geht automatisch auf https://pauseai.at online (GitHub Pages, siehe Reiter *Actions*).

Name und Ort im Impressum und in der Datenschutzerklärung stehen direkt im Code, ebenso die Kontakt-E-Mail (offizielle PauseAI-Adresse) in `js/inhalte.js`, `impressum.html` und `datenschutz.html`. Secrets braucht die Veröffentlichung keine.

## Lokal ansehen

`index.html` doppelklicken, oder einen kleinen Server starten:

```sh
python -m http.server 8765
```

und http://127.0.0.1:8765 öffnen.

## Lizenzen

Die Schriften unter `fonts/` stehen unter der SIL Open Font License 1.1.
