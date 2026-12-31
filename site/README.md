# FlowBench — Statische Vergleichs-Website (0 € Hosting)

Diese Website ist komplett ohne Build-Tool oder bezahltes Hosting lauffähig (**0 €/Monat** via GitHub Pages oder Cloudflare Pages).

## Enthaltene Seiten & Assets

- `index.html` — Hauptseite mit **interaktivem 2026-Kosten-Rechner** (Zapier, Make.com, n8n Cloud, Self-Hosted n8n on Hostinger VPS, Pabbly Connect), Flaggschiff-Vergleichstabelle (1.000 AI Lead Workflows), Pricing-Trap-Audit, 3-Wege-Kaufempfehlung und kostenlosen Downloads.
- `styles.css` & `app.js` — Schlankes Design-System und 2026-Tarif-Rechenlogik.
- `downloads/flowbench-ai-lead-enrichment-n8n.json` — Direkt importierbarer 5-Schritt-n8n-Starter-Workflow.
- `downloads/flowbench-pricing-audit-2026.csv` — Kalkulations-Tabelle für Google Sheets / Excel.
- `go/<tool>/index.html` — Zentrale Weiterleitungs-Endpunkte (`/go/make/`, `/go/n8n/`, `/go/hostinger/`, `/go/pabbly/`, `/go/softr/`, `/go/zapier/`), die automatisch aus `data/affiliate-links.json` lesen.
- `imprint.html` & `privacy.html` — Compliance-Seiten (Platzhalter vor Live-Monetarisierung ausfüllen!).

## Affiliate-Links zentral scharf schalten (1-Datei-Workflow)

1. Nach Compliance-Check und Programm-Freischaltung öffnest du **nur** `../config/affiliate-links.json`.
2. Trage beim jeweiligen Programm deine freigeschaltete `affiliate_url` ein, ändere dessen `"status"` auf `"active"` und setze oben `"mode": "live"`.
3. Optional lokal synchronisieren: `./scripts/sync-links.sh` (beim Push auf `main` übernimmt das `.github/workflows/deploy-pages.yml` sogar automatisch!).
4. Sowohl das FTC-Disclosure-Banner auf der Startseite als auch alle `/go/<tool>/`-Links schalten automatisch auf Live-Affiliate-Betrieb um.
