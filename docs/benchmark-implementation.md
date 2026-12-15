# Benchmark implementation — 15.12.2026
Reference principles, not copied layouts or a claimed measured competitor ranking. Current public release remains a preview.
| Reference | Implemented transfer or remaining gap |
|---|---|
| Kollmann | Separate grower/buyer service pages; actual firm-specific specialties still unconfirmed |
| Stern | Family/company narrative remains blocked pending confirmed history |
| Anton | Professional profile remains blocked pending confirmed biography |
| Wine in Bulk | English entry page; full translation pending |
| Ciatti | Dated, sourced market overview, interpretation, limits |
| VINEX | Structured offer/demand draft; real trading and auth pending |
| Liv-ex | Proportional market comparison graphic and clear data provenance |
| iDealwine | Structured customer input and downloadable draft |
| WineTerm | Market explanation and expandable questions |
| Berry Bros. & Rudd | Consistent identity; historical storytelling pending verified history |
| Rosenthal | Documentary regional imagery concept; original business portraits pending |
| Wilson Daniels | Photography-led entry cards, controlled crop and contrast; visual review pending |
| Vintner | Clear headline and restrained visual system |
| Triage Wines | Individual audience landing pages |
| CrowdFarming.Wine | Focused offer and demand journeys |
| Vine Trail | Explicit professional buyer language |
| Two Hands Wines | Regional hero imagery, no invented winery story |
| Rutherford Ranch | Shared public layout and brand system; legacy demo styling excluded |
| TAMIS | Editorial line/grid system; final proprietary motif pending |
| Frey Commodities | Trading-oriented typography, tighter hierarchy and disciplined spacing |
| GSA | Restrained accent and stable brand colors; final logo pending |
| Almora Trading | Shared public components and navigation |
| Neveling Handels | Public brand consistency; business stationery pending |
| Terra Nuova | Clear corporate messaging, English entry |
| Olam | Separation of corporate and market content |
| Sustainability Solutions Group | Reusable editorial rules; brand assets pending |
| Pictet | Spacious editorial sections, readable source-linked market analysis |
| Maersk | Guided customer pathways; real service execution pending |
| Stripe | Direct task-oriented calls to action, form transparency, keyboard details |
| NBWA | Accessible industry context and practical market explanation |
## Actual implementation
- Hero, navigation, audience entry cards, editorial spacing, market figure, public page introductions, FAQs and footer.
- Four approved colors unchanged; no unverified company facts added.
- Media pipeline retries original image if a thumbnail is unavailable, with size and JPEG validation.
- Existing inquiry drafts remain local; no claim of authenticated access or real submission.
- No visual browser acceptance or Lighthouse data. No claim that these changes equal or surpass the referenced sites.

## Erweiterung: funktionsfähige öffentliche Module
- Region explorer: sechs offizielle Weinbaubereiche, schematisch statt erfundener exakter Karte. Quelle Weinland Mosel.
- Rechner: frei eingestellte Mengen, €/l oder €/hl, optionale Provision, Transportkosten, Tankkapazität. Keine Firmenkondition. Rechentests im Build.
- Marktarchiv mit einer eigenen datierten Einordnung und klar gekennzeichneten externen Quellen. Keine fingierten historischen Berichte.
- Servicecenter mit tatsächlichen Downloads, Glossar-Suche, Quellen. Interaktiver typischer Vermittlungsablauf auf Startseite und Werkzeugseite.
- Noch blockiert: freigegebene Firmenzahlen, Personenbilder, Kundenreferenzen, Chronik, echte Angebotsdaten, Backend und Authentifizierung. Keine neue visuelle Abnahme; noindex bleibt aktiv.

## Präsentationsdemo
- Explicitly labelled fictional metrics, chronology, role placeholders, case studies, price series and portal fixtures in `src/data/presentation-demo.ts`. No real customer testimonials or implied endorsements.
- Dedicated interactive partner simulation: browse and filter offers, switch to needs, match two Riesling lots to a model need, simulate completion and reset. No actual transactions/authentication.
- Existing public site is reachable on GitHub Pages despite noindex; demo notice appears on BaseLayout. Noindex is not access control. Replace/remove all fixtures and the presentation routes before production, verify all facts, contact details, photographs and legal information; implement actual auth and backend. Keep actual public statistics separate from simulated price series. Visual acceptance remains pending.

## Erzeugerservice – 15.12.2026
Aufgabenorientierter Einstieg, vorhandene Registrierung und Winzerportal verlinkt; detaillierte 2-Schritt-Partiemeldung mit gemeinsamem Demo-LocalStorage, lokale Bearbeitung/Rückzug, Beispielnachfrage, Erlösrechner, Downloads, 13 FAQs, simulierter Rückruf. Analysedatei: nur lokaler Dateiname, kein echter Upload. Die simulierte Verarbeitung enthält keine echte Übermittlung, Zahlungsabwicklung, Authentifizierung oder Vertragswirkung.

## Task-first Erzeuger UX
Öffentliche Landingpage: drei klar getrennte Aufgaben. Eigene Partiemeldungsseite mit fünf fachlichen Grundangaben, direktem Speichern und freiwilliger Detailansicht; vorhandene Demo-Speicherlogik bleibt bestehen. Nachfrage, Rechner, Unterlagen, FAQ und Rückruf auf separater Serviceseite. Portal-Link führt direkt zur Partiemeldung unter Erhalt des Betriebsbezugs. Keine echte Anmeldung oder Übermittlung. Bild nur bei vorhandenem lokalem Asset; Browserabnahme offen.

## Mosel-Editorial / Erzeuger
Gezielter visueller Umbau nach den öffentlich zugänglichen Taste- und Impeccable-Designregeln; Details in docs/grower-design.md. Unveränderte Demo-Funktionalität, verifizierte Bildquellen, lokale Schriften. Keine visuelle Abnahme behauptet.

## Bedarfsübergreifende Vermittlungsplanung
Operative Oberfläche mit dem bestehenden lokalen Demo-Partienbestand und akzeptierten Demo-Bedarfen; zusätzliche gekennzeichnete Modellkellerei. Prioritätsabhängige Mengenplanung ohne doppelte Literzuordnung innerhalb eines Plans, Prüfung vorhandener Grundkriterien und Rückmeldungen, Verbot von Teilmengen bei entsprechender Angabe, nachvollziehbare Nichtzuordnung, CSV-Export. Keine echte Reservierung, keine fachliche Qualitätsfreigabe, kein Versand. Bestehende Einzelbedarfsansicht bleibt separat. Neue Rechen- und Browserprüfungen. Bewusst separater Branch, um das laufende Design-Deployment nicht abzubrechen.

## Gemeinsamer Demo-Vorgang
Ein Planvorschlag kann als lokaler Vorgang übernommen werden. Restbestand und Restbedarf werden um seine Sollmenge reduziert; bei Konflikten keine weitere Planung. Rollenbezogene Aufgaben: Winzer bestätigt, Kommission prüft und setzt Modellkonditionen, Fahrer bestätigt Abholung, Abnehmer Empfang, Kommission berechnet Provision. Bei Mengenabweichungen keine automatische Abrechnung. Transportentwurf als eindeutig ungültige Textdatei, gemeinsame Historie, Betriebsaktenintegration und interner Bestands-/Nachfragevergleich. Öffentliche Marktseite zeigt getrennte fiktive aggregierte Angebote und Bedarfe. Keine echten Reservierungen, Rechnungen, Transporte oder Nachrichten; alte Modellabläufe bleiben getrennt. Browser- und Rechentests ergänzt; Ausführung und visuelle Freigabe offen.

## Persönliche Zollkompetenz als Differenzierungsmerkmal
Auf Auftraggeberangabe vom 15.12.2026 ergänzt: Nadine bringt Fachkenntnisse in Zollangelegenheiten ein. Diese reale Teamkompetenz wird getrennt von den fiktiven Teamrollen auf der Unternehmensseite beschrieben und auf Startseite, Abnehmerseite, Handelswerkzeugen und englischer Seite verlinkt. Keine erfundenen Zertifikate oder verbindliche Zollvertretungszusagen. Perspektivisch Zoll- und Dokumentenprüfung durch Nadine in internationalen Vorgängen; die jetzige Ergänzung ist redaktionell, kein automatisiertes Zollsystem.
