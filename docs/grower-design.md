# Erzeuger — Gestaltungsrichtung: Mosel-Editorial
Scope: öffentliche Erzeugerseite (Persuade / B2B service). Partiemeldung (Operate) bleibt funktional und zurückhaltend.

## Verbindliche Entscheidungen
- Markenfarben #0B3149, #8A97A1, #F26422, #DDE4E8 bleiben unverändert. Weiß als Neutralfläche. Orange nur für Hauptaktionen und punktuelles Detail.
- Eigenständige typografische Stimme: lokal ausgelieferte Source Serif 4 Variable für redaktionelle Überschriften, bestehende Inter Variable für Navigation, Fließtext und Formulare.
- Großes, unüberlagertes reales Moselmotiv im asymmetrischen Hero; keine Kachelwand, keine Glas-, Schatten- oder Verlaufeffekte. Ein zweites, eigenständiges Traubenfoto trägt die Prozesssektion. Rechte: Piesport/Rauenstein CC BY-SA 3.0; Neef/Peulle CC0. Fallback als typografische Markenfläche, wenn der Build ein Foto nicht abrufen kann. Keine Aussage, dass es eigene Betriebe sind.
- Eine zentrale Aktion auf der ersten Seite (Wein anbieten); bestehende Partner- und Registrierungswege im unmittelbar folgenden Abschnitt. Servicewerkzeuge bleiben auf eigener Seite. Formular, LocalStorage, Portal und Demo-Kennzeichnung bleiben unverändert.
- Unterschiedliche Kompositionen mit übereinstimmenden Außenkanten, 16px+ Lesetext, klare Linknamen, sichtbarer Tastaturfokus, ruhige Hover-Bewegung und reduced-motion.

## Grundlagen und Grenze
Öffentliche Originalanleitungen von Leonxlnx/taste-skill (design-taste-frontend 2.5.1) und pbakaus/impeccable (4.13.16) sowie die Craft-Floor-, Layout- und Copy-Prinzipien wurden als Designregeln gelesen. Die zugehörigen lokalen CLI-Skripte, automatischen Skill-Gates und vollständige Browserprüfung konnten in dieser Umgebung nicht ausgeführt werden. Kein behaupteter bestandener Skill-Score oder Screenshot-Audit. Browserabnahme bei 1440, 1024, 768 und 390px, reale Medienverfügbarkeit und Bedienpfade bleiben zu kontrollieren.

## Qualitätsrunde 15.12.2026
Die erste CI-Ausführung (49544308216) baute 257 Seiten und lud beide benötigten Fotos erfolgreich. Playwright 1.56.1 konnte auf ubuntu-26.04 nicht installiert werden. Runner auf ubuntu-24.04 fixiert, Prüfungen unverändert obligatorisch. Erzeuger-Hero: direkter Portalweg, weniger dekorative Elemente, responsive Navigation, klare Kontakt-Aktion, präzisere Hover-/Presszustände und Fokus nach lokaler Speicherung. Zusätzliche Viewport-Screenshots und Portal-Integrationsprüfung. Noch keine vollständige Browserabnahme.
