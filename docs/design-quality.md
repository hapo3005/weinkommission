# Design- und Qualitätsstandard

## Rollen und Aufgaben
| Standard | Anwendung |
|---|---|
| Taste | Art Direction, authentische Bildregie, eigenständige Komposition, typografisches System, klare Hauptaktion, reduzierte Copy |
| Impeccable | Persuade/Operate/Read, Hierarchie, Kontrast, Layout, responsive Gestaltung, alle Zustände, Tastaturbedienung und echte Abnahme |
| Emil Kowalski | Animation nur mit Zweck; direktes Feedback, kurze unterbrechbare Übergänge, konkrete CSS-Eigenschaften, keine Animation häufiger Tastaturaktionen, prefers-reduced-motion |
| Browser-Gate | Automatisierte Prüfung der gebauten Website, Screenshots, Layout/Overflow, JavaScript-Fehler, lokale Ressourcen, interne Routen, axe-core, wichtige Nutzerabläufe |

Die Originalquellen sind mit Revision in design-skill-sources.json dokumentiert. Sie können mit npm run skills:fetch in einen lokalen ignorierten Ordner geladen werden. Die Beschaffung ist ausdrücklich nicht dasselbe wie die Installation als ChatGPT- oder Codex-Skill. Der Fetch lädt Referenzen und Skripte, führt keine fremden Skripte aus. Vor deren Ausführung Herkunft und Inhalte prüfen. Die eigenen Projekt-Gates laufen unabhängig von den externen Skill-CLIs.

## Nicht verhandelbar
- Verbindliche Palette in brand-colors.md, keine Änderungen ohne Freigabe.
- Hauptaufgabe unmittelbar erkennbar, wenige gleichzeitige Aktionen, optionale Angaben erst auf Wunsch.
- Public: hochwertige regionale Fotografie, keine Fotos als leere Platzhalter, klare Bildrechte. Operate: vertraute Controls, stabile Positionen, keine Showeffekte. Read: Quellen und Aktualität.
- Kontrast mindestens WCAG AA, sichtbarer Fokus, semantische Struktur, korrekt beschriftete Eingaben, keine horizontalen Überläufe auf Seitenebene. Touchziele bevorzugt 44–48px.
- Testdaten bleiben eindeutig markiert; keine tatsächlichen Verträge, personenbezogenen Daten oder Authentifizierungsversprechen im öffentlichen Prototyp.
- Motion: Druckfeedback 100–160ms, Hover meist 150–200ms, UI-Übergänge meist unter 300ms, custom ease-out, reduced-motion respektieren. Häufige Aktionen möglichst sofort.
- 1440, 1024, 768, 390 CSS-Pixel: Screenshot und technische Prüfung. Bei kritischen/ernsten axe-Befunden, defekten Hauptpfaden, JS-Fehlern, fehlerhaften lokalen Assets und horizontalem Seitenüberlauf kein Deployment. Das Gate bewertet keine ästhetische Exzellenz automatisch.
- Screenshots und JSON-Bericht als Actions-Artefakt aufbewahren. Visuelle Abnahme, reale mobile Geräte, manuelle Barrierefreiheit, Cross-Browser und Sicherheitsprüfung bleiben eigenständige Schritte.

## Workflow
Brief → vorhandene Referenzen und Stilregeln lesen → Designentscheidung → Umsetzung im vorhandenen Astro-System → Build → Browser-Gate → visuelle Beurteilung anhand der Screenshots → Korrekturen → Freigabe.
Für die Präsentationsdemo automatisches technisches Gate vor dem Deployment; manuelle finale Freigabe vor Produktivbetrieb. Keine Indexfreigabe bis alle Demo-Inhalte geprüft sind.

## Lokale Befehle
npm install
npx playwright install chromium
npm run skills:fetch
npm run build
npm run qa:browser

Browser-Gate startet einen lokalen HTTP-Server für dist und beendet ihn anschließend. Keine echten Geschäftsdaten oder externe Nachrichten. Ergebnisse unter qa-results/. Bei einem Fehler in GitHub Actions bleibt die letzte erfolgreich veröffentlichte Version bestehen. 

CI-Hinweis: Playwright 1.56.1 benötigt einen unterstützten Runner. GitHub Actions verwendet explizit ubuntu-24.04, nicht ubuntu-latest (26.04 war inkompatibel).

## Projektweite Anwendung (15.12.2026)
Vorheriger Browserlauf: 80 Prüfungen, 9 Befunde: Kontraste im Winzerportal und Registrierung (4 Viewports), Tastaturzugang zur Partner-Tabelle (390px). Quellcode-Korrekturen: CI-Markenfarben im gemeinsamen operativen Brand-Layer, lesbarere Typografie, einheitliche Schriften, Portalzugang Abnehmer, Fokus und Press-Feedback, semantisch beschriftete scrollbare Tabellen, korrigierte Demo-Rollenbeschreibung. Browser-Gate um neun weitere repräsentative operative Routen erweitert; nicht alle 230 dynamisch erzeugten Winzerprofile einzeln visuell geprüft. Keine Freigabe ohne Ergebnis. Die Original-CLI der drei externen Skills ist nicht ausgeführt; die eigenen Browserprüfungen sind aktiv. Manuelle Screenshot-Abnahme separat erforderlich.

## Visuelle Reduktion: keine generischen KI-Signaturen
Keine künstlichen Abschnittsziffern, dekorativen Pfeile an Textlinks, nummerierten Kachelserien, farbig hervorgehobenen Satzpunkte oder wiederholten grafischen Platzhalter. Eindeutige Textlinks, klar erkennbare Aktionen, echte Fotos, typografische Hierarchie und Weißraum. Fachliche Mengen, Jahre, Vorgangsnummern, notwendige Prozessschritte und funktionale Symbole bleiben. Keine Kopie von Apple oder Porsche. Reduktionsprüfung zusätzlich zur bestehenden technischen und manuellen Abnahme.

## Operative Reduktion und Befundkorrekturen
Entfernt: wiederholte Pfeile in Beschriftungen, dekorative Ablaufziffern in der Automationsdarstellung, Buchstabenmarker der Dokumentmaske. Fachliche Vorgangsdaten und echte Statuskennzeichnungen bleiben. Zuteilungsübersicht: explizite Spalten-/Zellrollen und echte Links, Produktwahl als beschriftete Schaltflächengruppe mit Auswahlzustand. Ungültiger Listener für nicht vorhandenen Transport-Button entfernt. Zusätzliche Kontrastkorrekturen in älteren Ansichten. Der vorherige vollständige Prüflauf meldete 44 Befunde bei 116 Prüfungen; erneuter Lauf muss die Korrekturen bestätigen.

## Sichtbare Version und Reduktions-Regression
Die letzte bestätigte Live-Version vor dieser Korrektur war c972a50; nachfolgende Deployments waren fehlgeschlagen oder abgebrochen. Eine GitHub-Änderung ist keine Veröffentlichung. Jede HTML-Seite enthält nun wp-build mit der Commit-ID der CI. Die Browserprüfung kontrolliert sichtbare Link-/Buttontexte, dekorative Abschnittszähler, Pfeile aus CSS-Pseudoelementen und SVGs in Hauptaktionen. Startseiten-CTAs müssen exakt die zwei Textbeschriftungen ohne SVG enthalten. Rechtsseiten, Profilrubriken und Dokumentnavigation zusätzlich bereinigt. Funktionale Plus/Minus-, Status-, Such- und Menüzeichen bleiben zulässig. Keine Aussage über die visuelle Abnahme, bevor die tatsächlich ausgelieferte Version geprüft wurde.

## Korrekturlauf e0ecb4d / 15.12.2026
116 Prüfungen, 8 Befunde; ausschließlich Farbkontraste auf zwei operativen Seiten über vier Viewports. Keine Pfeil-/Zähler-Regressionsbefunde und keine weiteren Funktionsfehler protokolliert. Korrigiert: sonstige Partnerkategorie, Rücklink und zukünftiger Timeline-Eintrag. Browser-Gate unverändert; erneute Ausführung und Deployment müssen noch bestätigt werden.
