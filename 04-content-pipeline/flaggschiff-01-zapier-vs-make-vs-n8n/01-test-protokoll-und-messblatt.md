# Benchmark #01 — Reproduzierbares Test-Protokoll & OBS-Shot-List

**Thema:** *Zapier vs. Make.com vs. n8n: What 1,000 AI Lead Workflows Actually Cost (2026)*  
**Kosten für deinen Testlauf:** **0 €** (Zapier Free, Make Free, n8n lokal via Docker oder 14-Tage-Cloud-Trial).

---

## 1. Der einheitliche 5-Schritt-Test-Workflow („The FlowBench Test“)

In jedem Tool baust du exakt dieselbe geschäftliche Automatisierung nach:

1. **Step 1 — Webhook Trigger:** Empfängt einen neuen B2B-Lead als JSON-Payload.
2. **Step 2 — Normalize / Clean:** Trimmt E-Mail (lowercase) & Firmennamen.
3. **Step 3 — AI Lead Scoring:** Bewertet den Lead von 1–100 (JSON: `score`, `tier`, `reason`). *(0-€-Tipp: Wenn du noch keinen OpenAI-API-Key aufladen willst, nutze ein kostenloses API-Kontingent z. B. Google AI Studio Free Tier oder Groq Free Tier – wichtig ist nur, dass der Schritt in allen 3 Tools exakt gleich viele Workflow-Module/Tasks verbraucht!)*
4. **Step 4 — Router / IF Branch:** Trennt qualifizierte Leads (`score >= 75`) von kalten Leads.
5. **Step 5 — Output Action:** Schreibt qualifizierte Leads in ein Google Sheet (als CRM-Ersatz, 0 €).

### Beispiel-Test-Payload (per `curl` an jede Webhook-URL senden)

```bash
curl -X POST "DEINE_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "  Sarah.Miller@AcmeOps.io ",
    "company": "Acme Ops Agency",
    "use_case": "We run 1,200 client lead workflows per month on Zapier and pay over $130/mo. Looking to migrate."
  }'
```

---

## 2. Dein echtes Messblatt (beim eigenen Test ausfüllen!)

Trage hier **deine echten selbst gemessenen Werte** ein, bevor du das Skript finalisierst. So kannst du im Video zu 100 % ehrlich sagen: *„We built and ran this exact workflow ourselves.“*

| Messwert | Zapier (Free / Pro) | Make.com (Free / Core) | n8n Cloud (Starter) | Self-Hosted n8n (VPS) |
| :--- | :--- | :--- | :--- | :--- |
| **Aufbauzeit (Minuten)** | `[z. B. 8 min]` | `[z. B. 12 min]` | `[z. B. 15 min]` | `[z. B. 25 min inkl. Docker]` |
| **Verbrauchte Units für 1 Testlauf** | **4 Tasks** *(Trigger gratis)* | **5 Credits** *(inkl. Trigger)* | **1 Execution** *(alle 5 Nodes)* | **1 Run** *(unmetered)* |
| **Units hochgerechnet auf 1.000 Leads** | **4.000 Tasks** | **5.000 Credits** | **1.000 Executions** | **1.000 Runs** |
| **Benötigter Tarif (Annual / Monthly)** | Pro 5K (`$89` / `$133.50`) | Core 10K (`$12` / `$16`) | Starter 2.5K (`$20` / `$24`) | Hostinger KVM 2 (`~$6.99` Promo) |
| **Echter Stolperstein im Test** | `[z. B. Multi-Step nur im Paid-Plan / Trial]` | `[z. B. JSON-Parsing / Credits pro Modul]` | `[z. B. Expression-Syntax bei IF-Node]` | `[z. B. SSL/Updates selbst pflegen]` |
| **Ausführungszeit 1 Durchlauf (Sek.)** | `[messen]` | `[messen]` | `[messen]` | `[messen]` |

> **Wichtiger 0-€-Hinweis zu Zapier:** Der Zapier Free Plan erlaubt nur 2-Step-Zaps – neue Accounts erhalten aber standardmäßig einen kostenlosen 14-Tage-Professional-Trial, mit dem du den 5-Step-Zap komplett kostenlos bauen, testen und für OBS aufnehmen kannst!

---

## 3. OBS-Aufnahme-Shot-List (8 kurze Einzel-Clips)

Nimm diese 8 Clips sauber in 1080p (Browser-Zoom 120 %, ohne private Tabs!) auf:

- `clip-01-calculator-hook.mp4` (15 Sek.): Live-FlowBench-Website öffnen, Preset **1,000 AI Leads** zeigen – der harte Kontrast `$89/mo` vs `$12/mo` vs `$6.99/mo`.
- `clip-02-workflow-diagram.mp4` (15 Sek.): Den 5-Schritt-Lead-Workflow klar im n8n-Canvas zeigen (Webhook → Clean → LLM → IF → Sheet).
- `clip-03-zapier-run.mp4` (25 Sek.): Den 5-Schritt-Zap in Zapier zeigen + Task-History-Log (Zoom auf „4 Tasks consumed“).
- `clip-04-make-run.mp4` (25 Sek.): Dasselbe Szenario in Make.com ausführen + die kleinen Credit-Blasen (`1` pro Modul = `5 Credits`) heranzoomen.
- `clip-05-n8n-run.mp4` (25 Sek.): `flowbench-ai-lead-enrichment-n8n.json` ausführen + Execution-Log zeigen (Zoom auf „1 Execution“ für alle 5 Nodes!).
- `clip-06-scale-slider.mp4` (25 Sek.): Zurück zum FlowBench-Rechner: Slider live hochziehen auf **5,000 Agency (7 steps)** und **15,000 Scale (10 steps)** – zeigen, wie Zapier explodiert und n8n Make überholt!
- `clip-07-pricing-traps.mp4` (20 Sek.): Scroll über die 4 „Hidden Pricing Traps“ auf der FlowBench-Seite.
- `clip-08-templates-cta.mp4` (15 Sek.): Klick-Vorschau auf die 3-Wege-Empfehlung + Download-Buttons für JSON & CSV auf `https://merdijanibrahimi7-oss.github.io/flowbench/`.
