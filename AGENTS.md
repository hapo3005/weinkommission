# Verbindlicher Entwicklungsstandard: Weinkommission Porn

Gilt für alle Design-, Frontend-, UX-, UI- und Interaktionsaufgaben im Repository, einschließlich Startseite, Erzeuger, Abnehmer, Markt, Partnerportal und interner Demo. Im ChatGPT-Projekt soll dieselbe Arbeitsweise gelten.

## Vor jeder visuellen Änderung
1. Lesen: docs/design-quality.md, docs/brand-colors.md und den betroffenen Quellcode. Bestehende Nutzerentscheidungen, Farben, Funktionen und Geschäftsprozesse bewahren. Die Demo bleibt klar gekennzeichnet.
2. Die drei Original-Skills aus docs/design-skill-sources.json konsultieren (festgelegte Revisionen). Bei fehlendem Zugriff die Grenze benennen. Nicht behaupten, einen Skill oder ein Prüfprogramm ausgeführt zu haben, wenn nur die Anleitung gelesen wurde.
3. Oberfläche einordnen: Persuade (öffentliche Unternehmensseiten), Operate (Portal und Formulare), Read (Markt und Fachinformationen). Gestalterische Entscheidungen anhand der tatsächlichen Nutzeraufgabe begründen.
4. Nicht nur CSS nachbessern: Bildregie, Typografie, Komposition, Navigation, Kopie, Zustände, Interaktionen und Konsistenz zusammen prüfen. Keine austauschbaren Kachelwände, dekorativen Verläufe oder generischen KI-Layouts. Keine unbelegten Geschäftsaussagen.
5. Mit Taste (Art Direction), Impeccable (Design Engineering/UX) und Emil (Interaktionsdetails) arbeiten. Die freigegebene Markenidentität hat Vorrang.

## Vor Veröffentlichung
- npm run build
- npm run qa:browser (Chromium benötigt: npx playwright install chromium)
- Screenshots und QA-Bericht prüfen. Automatisierte Checks sind notwendige, nicht hinreichende Abnahme; visuelle Bewertung bleibt zusätzlich Pflicht. Fehler nicht durch Entfernen von Tests oder pauschale Ausnahmen kaschieren.
- GitHub Actions blockiert Deployment bei fehlgeschlagenem Build/Browser-Gate. Bei Änderungen der Regeln oder Referenzrevisionen explizit dokumentieren.
- In Chat/PR klar unterscheiden: Code geschrieben, Tests ausgeführt, Build erfolgreich, Deployment erfolgreich, visuell abgenommen. Keine fiktiven Qualitätsnoten.
