# Flagship #01 — Englisches YouTube-Skript (TTS-optimiert, ca. 8–9 Min.)

> **Sprecher-Hinweise (Clipchamp / Open-Source-TTS):**
> - Geschwindigkeit: **1.05×** · Stimme: ruhig, klar, analytisch (z. B. *Andrew* oder *Brian*).
> - Eckige Klammern `[OBS CUE: ...]` sind **Regieanweisungen für deinen Schnitt** – NICHT mit in die TTS-Stimme kopieren!
> - Ersetze die zwei `[DEINE MESSZEIT]`-Stellen nach deinem eigenen Testlauf durch deine echten gemessenen Minuten.

---

## 00:00 — Hook & Ergebnis vorab (0:00–0:45)

`[OBS CUE: clip-01-calculator-hook.mp4 — Start directly on the FlowBench calculator preset "1,000 AI Leads (Flagship)". Zoom into the monthly cost column: $89 vs $12 vs $20 vs ~$6.99.]`

Running one thousand five-step AI lead workflows costs eighty-nine dollars a month on Zapier — or one hundred thirty-three dollars if you pay monthly.

Run the exact same workflow on Make.com, and the bill drops to twelve dollars a month.

Run it on n8n Cloud, and it is twenty dollars.

Self-host n8n on a basic VPS, and it drops under seven dollars a month.

Most comparison videos just read pricing pages out loud. At FlowBench, we actually build the exact same workflow on every platform, count every single task, credit, and execution, and audit the hidden traps nobody mentions.

And yes — our interactive 2026 cost calculator and the exact n8n JSON workflow from this test are free to download in the description below. No email signup required.

---

## 00:45 — Der einheitliche 5-Schritt-Benchmark (0:45–1:45)

`[OBS CUE: clip-02-workflow-diagram.mp4 — Show the 5-step canvas cleanly. Highlight each node one by one as spoken.]`

To make this a fair test, every platform ran the exact same real-world B2B workflow.

Step one: a Webhook receives a new inbound lead with an email, company name, and short use-case note.

Step two: we normalize and trim the text fields so messy inputs do not break downstream filters.

Step three: we call an LLM to score lead fit from one to one hundred and return strict JSON.

Step four: a conditional branch checks whether the score is seventy-five or higher.

Step five: qualified leads are written to our CRM sheet.

Same five steps. Same payload. One thousand leads per month. Let us look at how each billing engine actually counts that single run — because that is where your money disappears.

---

## 01:45 — Test 1: Zapier (Der Task-Multiplikator) (1:45–3:05)

`[OBS CUE: clip-03-zapier-run.mp4 — Show the 5-step Zap, trigger one test payload, then zoom in on Task History showing 4 tasks billed.]`

First up: Zapier.

Setup was fast — it took us roughly `[DEINE MESSZEIT, z. B. eight]` minutes because Zapier's interface is genuinely beginner-friendly and its app directory is massive.

Here is the catch. Zapier does not charge for the trigger, which sounds generous. However, every single action step after the trigger burns one task.

In our five-step workflow, one single lead consumes four tasks.

Multiply four tasks by one thousand leads, and you burn four thousand tasks every month.

On Zapier's 2026 pricing, the two-thousand-task tier is not enough. You are immediately pushed into the five-thousand-task Professional tier: eighty-nine dollars per month billed annually, or one hundred thirty-three dollars and fifty cents billed monthly.

And here is Trap Number One: if you use Zapier's built-in "AI by Zapier" steps instead of a raw API call, newer model-tier billing can consume multiple tasks for a single AI step. Your bill scales silently every time you add one more cleanup or routing step.

---

## 03:05 — Test 2: Make.com (Credits statt Tasks) (3:05–4:35)

`[OBS CUE: clip-04-make-run.mp4 — Show the Make scenario running live. Zoom into the small bubble "1" above each of the 5 modules = 5 credits.]`

Next, we rebuilt the exact same workflow in Make.com.

Setup took `[DEINE MESSZEIT, z. B. twelve]` minutes. Mapping JSON fields visually is very intuitive, and you can test everything on Make's generous free tier, which gives you one thousand monthly credits.

Watch closely at how Make counts usage. Make renamed "operations" to "credits," and unlike Zapier, Make counts the trigger module too.

So our five-step workflow consumes five credits per lead — five thousand credits for one thousand leads.

Even though Make counts more units than Zapier, each unit is drastically cheaper.

Make's Core plan gives you ten thousand credits for twelve dollars per month billed annually, or sixteen dollars billed monthly. That leaves you with five thousand credits to spare — roughly an eighty-six percent cost reduction compared to Zapier.

Here is Trap Number Two to watch out for on Make: scheduled polling triggers. If you set a scenario to check an app every minute instead of using an instant webhook, every empty check burns credits. Always use instant webhooks whenever possible.

---

## 04:35 — Test 3: n8n Cloud & Self-Hosted VPS (Der Schritt-Killer) (4:35–6:25)

`[OBS CUE: clip-05-n8n-run.mp4 — Show the imported flowbench-ai-lead-enrichment-n8n.json executing. Zoom into the Execution Log: 5 green nodes, "1 execution" total.]`

Now let us look at n8n — where the billing math flips completely.

Setup took `[DEINE MESSZEIT, z. B. fifteen]` minutes, and if you import our free JSON blueprint from the FlowBench website, it takes under two minutes.

Look at the execution log. All five nodes ran — Webhook, Normalize, LLM Scoring, IF router, and Output.

How many billable units did n8n count? Exactly one execution.

Whether your workflow has five steps or twenty-five steps with AI agents, memory, and loops, n8n Cloud still counts it as one single execution.

At one thousand leads per month, you use one thousand executions — well inside n8n Cloud's Starter plan, which includes two thousand five hundred executions for twenty dollars a month billed annually, or twenty-four dollars monthly.

Here is Trap Number Three: on n8n Cloud Starter, if a traffic spike pushes you past two thousand five hundred executions, workflows pause until reset or upgrade.

And what if you want zero execution limits altogether?

Because n8n's Community Edition is free to self-host, you can deploy it with a one-click Docker template on a VPS — for example, a Hostinger KVM 2 server with eight gigabytes of RAM, which starts around seven dollars per month on introductory multi-year billing.

Now for Trap Number Four — the honest catch most hype videos hide: VPS promo rates renew higher after your first term, and you are responsible for basic updates and backups. If you hate touching servers, paying twenty dollars for managed n8n Cloud is often cheaper than losing two hours troubleshooting Linux.

---

## 06:25 — Der Skalierungs-Schock: 5.000 & 15.000 Workflows (6:25–7:30)

`[OBS CUE: clip-06-scale-slider.mp4 — Open FlowBench Calculator live. Click preset "5,000 Agency (7 steps)", pause 3 seconds, then click "15,000 Scale (10 steps)". Show Zapier hitting $289–$999/mo while n8n overtakes Make.]`

At one thousand leads, Make.com is actually cheaper than n8n Cloud — twelve dollars versus twenty dollars.

Watch what happens on our live FlowBench calculator the moment your workflows grow more complex.

Let us click the Agency preset: five thousand runs per month with seven steps.

Zapier jumps to two hundred eighty-nine dollars per month annual — over four hundred thirty dollars monthly.

Make consumes thirty-five thousand credits and climbs to forty-eight dollars per month.

n8n Cloud Pro sits at fifty dollars — virtually tied with Make, while handling far richer AI agent logic.

Now push it to fifteen thousand runs with ten steps — a real production AI pipeline.

Zapier explodes to nine hundred ninety-nine dollars per month.

Make hits one hundred eighty dollars because every extra step multiplies your credit burn.

n8n Cloud drops to half of Make's cost at ninety dollars, because ten steps still equal one execution.

And self-hosted n8n on a VPS stays near ten to eleven dollars a month.

Also worth noting: if you simply want a straightforward Zapier-style builder with predictable task bundles, Pabbly Connect lands at sixteen dollars per month for our one-thousand-lead benchmark.

---

## 07:30 — Das 3-Wege-Urteil: Welches Tool passt zu dir? (7:30–8:40)

`[OBS CUE: clip-08-templates-cta.mp4 — Show the 3-Way Decision Cards and the Free Downloads section on the FlowBench site.]`

So stop guessing and pick based on your exact situation:

Path One: Pick **Make.com** if you are migrating off Zapier, want the cleanest visual builder with zero server headaches, and your workflows average three to seven steps. At twelve dollars a month, it is the fastest win for most small businesses.

Path Two: Pick **n8n Cloud** if you are building multi-step AI agents, custom JSON transformations, or ten-plus-step workflows — and you want someone else to manage uptime and SSL.

Path Three: Self-host **n8n on a Hostinger VPS** if you run five thousand or more monthly automations, build client workflows for an agency, and want flat-rate economics with no execution caps.

Click the top link in the description to test your own monthly volume in our free FlowBench Cost Calculator and grab the exact five-step n8n JSON template and 2026 pricing audit sheet.

Next week, we are stress-testing n8n Cloud versus Self-Hosted n8n on a VPS — including real setup time, renewal math, and failure recovery. Subscribe if you want benchmarks built on real runs instead of guesswork.
