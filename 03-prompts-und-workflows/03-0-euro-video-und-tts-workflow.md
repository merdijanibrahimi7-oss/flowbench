# 03 — 0-€-Produktions-SOP: Bildschirmaufnahme, rechtssichere KI-Stimme & Schnitt

Diese Schritt-für-Schritt-Anleitung stellt sicher, dass deine gesichtslosen Benchmark-Videos **professionell aussehen**, **0 € kosten** und **100 % kommerziell rechtssicher** bleiben.

---

## 1. Bildschirmaufnahme mit OBS Studio (0 €, Open Source)

1. **Auflösung & Bildrate:**
   - Canvas & Output: `1920 × 1080` (1080p)
   - FPS: `30 fps` (reicht für Software-Tests völlig aus und spart enorm Speicher/Renderzeit)
   - Format: `.mkv` aufnehmen → in OBS automatisch zu `.mp4` remuxen (schützt vor Datenverlust bei Absturz).
2. **Sauberer Browser für Aufnahmen (Profi-Trick):**
   - Lege ein separates Chrome/Brave-Profil `FlowBench Recording` an: **keine privaten Lesezeichen**, keine sichtbaren privaten E-Mails/API-Keys, Browser-Zoom auf **110–125 %** stellen (damit Text auch auf dem Handy lesbar ist!).
   - Alle echten API-Keys (OpenAI, Webhooks) vor dem Aufnehmen unkenntlich machen oder Dummy-Keys im Video verwenden.
3. **Aufnahme-Struktur:**
   - Nimm nicht alles in einem Stück auf, sondern in **6–8 kurzen Einzel-Clips** passend zu den `[OBS CUE]`-Abschnitten im Skript (z. B. `01-calculator-reveal.mp4`, `02-zapier-workflow.mp4`, `03-make-credits.mp4`, `04-n8n-execution.mp4`). Das halbiert die Schnittzeit!

---

## 2. Rechtssichere 0-€-KI-Stimme (ohne eigene Stimme)

> **WICHTIG:** Nutze **NICHT** den kostenlosen Tarif von ElevenLabs – dessen Nutzungsbedingungen verbieten kommerzielle Nutzung (und ein Affiliate-YouTube-Kanal ist kommerziell!).

### Option A (Schnellster Start, 0 €): **Microsoft Clipchamp (Free Tier)**
- Integrierte neuronale englische Stimmen (z. B. *Andrew*, *Brian*, *Guy* oder *Jenny* – ruhig, klar, sachlich).
- **Geschwindigkeit:** leicht anheben auf **1.05×** für knackigen YouTube-Rhythmus.
- **Pausen:** Nutze kurze Sätze und explizite Zeilenumbrüche im Skript, damit die Betonung natürlich bleibt.
- Exportiere direkt als Audio/Video (1080p ohne Wasserzeichen im Free Tier).

### Option B (Maximale Kontrolle, 100 % lokal & Open Source, 0 €): **Kokoro TTS / Piper TTS**
- Läuft komplett lokal ohne Zeichenlimit und unter permissiver Open-Source-Lizenz (Apache-2.0 / MIT).
- Perfekt, sobald du Skripte automatisiert per Kommandozeile in `.wav`-Dateien rendern willst.

---

## 3. Schnitt-Rhythmus gegen Wegklicken (Clipchamp oder DaVinci Resolve Free)

Da du kein Gesicht zeigst, muss sich **alle 12–20 Sekunden visuell etwas auf dem Bildschirm bewegen**:
- **Zoom-Ins (115–130 %)** auf wichtige Zahlen (z. B. verbrauchte Tasks/Credits, monatliche Kosten im FlowBench-Rechner).
- **Klare Text-Callouts** (2–4 Wörter in `Plus Jakarta Sans` / `IBM Plex Mono`, z. B. `"4 Tasks / Lead = $89/mo"`).
- **Leise Hintergrundmusik (0 €):** Nur lizenzfreie Tracks aus der **YouTube Audio Library** (Filter: *Attribution not required*, ruhiger Tech/Lo-Fi-Beat bei ca. `-28 dB` bis `-32 dB`, damit die Stimme immer kristallklar im Vordergrund bleibt).
- **Lücken schneiden:** Entferne alle stillen Pausen > 0,4 Sekunden zwischen Absätzen.

---

## 4. Upload- & Qualitäts-Checkliste (vor jedem Klick auf „Veröffentlichen“)

- [ ] **Erste 30 Sekunden geprüft:** Wird das konkrete Problem + die Kostendifferenz sofort sichtbar?
- [ ] **Keine sensiblen Daten im Bild:** Keine privaten E-Mails, API-Keys, Adressen oder Browser-Tabs sichtbar.
- [ ] **Kapitel (Timestamps)** in der Beschreibung ab `00:00` eingetragen (hilft YouTube & Google-Suche).
- [ ] **Link zur FlowBench-Vergleichsseite** (`https://merdijanibrahimi7-oss.github.io/flowbench/`) ganz oben in Zeile 1–2 der Beschreibung + im angepinnten Kommentar.
- [ ] **Compliance-Check:** FTC-Disclosure vorhanden (sobald Affiliate-Links aktiv sind) und Impressums-Link im Kanalprofil hinterlegt.
- [ ] **Endscreen (letzte 15 Sek.):** Verweis auf nächstes Benchmark-Video bzw. Playlist.
