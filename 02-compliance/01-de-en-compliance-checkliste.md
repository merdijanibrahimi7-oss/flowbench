# 01 — DE / EN Compliance-Checkliste (Wohnsitz Deutschland + englischer Affiliate-Kanal)

> **Wichtiger Hinweis:** Dieses Dokument ist eine strukturierte Praxis-Checkliste zur Orientierung und **keine Rechts- oder Steuerberatung**. Prüfe offene Punkte vor dem ersten echten Geldfluss im Zweifel kurz mit deinem zuständigen Gewerbeamt, Finanzamt oder einer Steuerberatung.

---

## 1. Warum wir das vor dem ersten Live-Affiliate-Link trennen

Du startest mit **0 € Budget** und baust zuerst das System, die Website und echte Benchmarks auf. Sobald du jedoch **Affiliate-Links mit Gewinnerzielungsabsicht** veröffentlichst, gelten rechtliche Regeln sowohl für deinen **Wohnsitz (Deutschland/EU)** als auch für dein **Zielpublikum (USA/International)**.

Darum arbeitet FlowBench mit einem **2-Stufen-Schalter** in [`config/affiliate-links.json`](../config/affiliate-links.json):
- **Stufe A (`"mode": "content_only"` / `"status": "pending"`):** Alle Links zeigen auf ganz normale, unmonetarisierte Hersteller-URLs (0 € Kosten, kein Affiliate-Tracking). Perfekt zum Lernen, Aufbauen und Testen.
- **Stufe B (`"mode": "live"` / `"status": "active"`):** Erst wenn die Pflichtpunkte unten erledigt sind, schaltest du echte Tracking-Links scharf.

---

## 2. Checkliste vor Stufe B (erster scharfer Affiliate-Link)

### A. Gewerbe & Steuern (Wohnsitz Deutschland)
- [ ] **Gewerbeanmeldung prüfen:** Affiliate-Marketing gilt in Deutschland regelmäßig als gewerbliche Tätigkeit mit Gewinnerzielungsabsicht. Informiere dich bei deiner Stadt/Gemeinde über die Anmeldung eines Einzelgewerbes *(einmalige Gebühr je nach Gemeinde meist ca. 20–65 € – erst fällig, wenn du den gewerblichen Betrieb tatsächlich aufnimmst)*.
- [ ] **Fragebogen zur steuerlichen Erfassung (ELSTER):** Nach Gewerbeanmeldung ans Finanzamt übermitteln (ggf. **Kleinunternehmerregelung** prüfen, wenn Umsätze unter den gesetzlichen Grenzen liegen).
- [ ] **Ausländische Provisionen (Reverse Charge / USt-IdNr.):** Viele SaaS-Partnerprogramme sitzen in den USA oder der EU (z. B. Make/Celonis, PartnerStack, Impact, Hostinger). Eine kostenlose **USt-IdNr.** über ELSTER beantragen und im Auszahlungsprofil (z. B. W-8BEN-Formular für US-Anbieter) korrekt hinterlegen – damit keine unnötige US-Quellensteuer abgezogen wird!
- [ ] **Auszahlungskonto:** Prüfen, ob PayPal / Wise / Bankkonto sauber getrennt dokumentiert wird (Belege für jede Gutschrift sammeln).

### B. Impressum & Datenschutz (DDG / DSGVO – Pflicht bei Wohnsitz DE!)
Auch wenn dein Kanal & deine Website **komplett auf Englisch** sind, gilt bei Wohnsitz in Deutschland die Impressumspflicht (§ 5 DDG) für geschäftsmäßige Telemedien (Website **und** YouTube-Kanal!):
- [ ] **Impressum („Legal Notice / Imprint“)** auf der Website einbinden (Name, ladungsfähige Anschrift, E-Mail-Adresse, ggf. USt-IdNr.) – **von jeder Seite mit maximal 2 Klicks erreichbar**.
- [ ] **Impressums-Link im YouTube-Kanal** („Über“-Seite / Kanalbeschreibung) hinterlegen.
- [ ] **Datenschutzerklärung („Privacy Policy“)** auf der Website einbinden (Hinweis zu GitHub Pages / Cloudflare Pages Server-Logs, externen Affiliate-Links & Cookies erst nach Klick auf den Partner-Link).
- [ ] **Kein unnötiges Tracking:** Wir verzichten auf Google Analytics / Marketing-Pixel auf der statischen Website – so brauchst du zum Start keinen komplizierten Cookie-Banner!

### C. Affiliate-Kennzeichnung (FTC USA + deutsches UWG)
Da US- und EU-Recht Transparenz bei wirtschaftlichen Interessen verlangen:
- [ ] **FTC Affiliate Disclosure (Englisch)** klar sichtbar **oben** in jeder YouTube-Videobeschreibung (vor/direkt bei den Links, nicht versteckt ganz unten) und gut sichtbar auf jeder Vergleichsseite vor den Affiliate-Buttons.
- [ ] **YouTube-Upload-Häkchen:** Prüfen, ob bei reinen Affiliate-Links das YouTube-Feld *„Enthält bezahlte Werbung“* greift (für normale Affiliate-Links ohne bezahltes Sponsoring reicht meist die klare Disclosure in Beschreibung + Hinweis im Video; bei bezahlten Placements zwingend aktivieren!).
- [ ] **Kennzeichnung an den Links selbst:** z. B. `*` oder `(Affiliate link)` mit kurzer Erklärung direkt daneben.

### D. KI- & Urheberrechts-Compliance (YouTube & 0-€-Assets)
- [ ] **Kommerziell erlaubte KI-Stimme nutzen:** **Niemals** einen Free-Tier-Voice-Generator nutzen, der kommerzielle Nutzung untersagt (z. B. ElevenLabs Free Tier verbietet kommerzielle Nutzung). Stattdessen kommerziell nutzbare Optionen (z. B. Microsoft Clipchamp, lizenzfreie Open-Source-TTS-Modelle wie Piper/Kokoro mit permissiver Lizenz) verwenden.
- [ ] **YouTube „Altered or synthetic content“-Regel:** Eine einfache KI-Sprecherstimme bei einem echten Software-Screen-Recording ist kein realistisches Deepfake einer echten Person – dennoch niemals echte Stimmen fremder Personen klonen und bei synthetischen Szenen ehrlich bleiben.
- [ ] **Eigene Screenshots & Aufnahmen:** Nur selbst erstellte OBS-Aufnahmen und eigene Grafiken verwenden, keine fremden YouTube-Clips oder urheberrechtlich geschützten Stock-Fotos ohne passende Lizenz.
- [ ] **Keine Markenrechts-Verletzung in Domains/Handles:** Kein Tool-Name in deinem Kanal- oder Domainnamen (also `FlowBench`, niemals `MakeReviewOfficial` oder `n8nTutorials`).

---

## 3. Empfohlener Ablauf bei 0 € Startkapital

1. **Jetzt (0 €):** Projektordner, Benchmarks, Website-Code und erste kostenlose Vergleichsinhalte sauber im Modus `content_only` vorbereiten.
2. **Sobald der Startschuss für echte Affiliate-Links fällt:** Gewerbe anmelden, Impressum & Privacy Policy mit deinen echten Daten ausfüllen, `W-8BEN` / Wise / PayPal bei den Partnerprogrammen sauber hinterlegen, und danach in `config/affiliate-links.json` auf `live` umschalten.
