/* FlowBench 2026 Interactive Automation Cost Engine */
(function () {
  'use strict';

  const state = {
    runs: 1000,
    steps: 5,
    billing: 'annual', // 'annual' | 'monthly'
    linkConfig: null,
  };

  // Verified Dec 2026 pricing models (USD)
  function calcZapier(runs, steps, billing) {
    // Trigger is free; every action step consumes 1 task (multi-step requires paid plan)
    const tasksPerRun = Math.max(1, steps - 1);
    const totalTasks = runs * tasksPerRun;

    if (totalTasks <= 100 && steps <= 2) {
      return {
        cost: 0,
        tier: 'Free (100 tasks, 2-step limit)',
        unitsText: `${totalTasks.toLocaleString()} tasks / mo`,
      };
    }

    const tiers = [
      { tasks: 750, monthly: 29.99, annual: 19.99, name: 'Professional 750' },
      { tasks: 2000, monthly: 73.5, annual: 49.0, name: 'Professional 2K' },
      { tasks: 5000, monthly: 133.5, annual: 89.0, name: 'Professional 5K' },
      { tasks: 10000, monthly: 193.5, annual: 129.0, name: 'Professional 10K' },
      { tasks: 20000, monthly: 283.5, annual: 189.0, name: 'Professional 20K' },
      { tasks: 50000, monthly: 433.5, annual: 289.0, name: 'Professional 50K' },
      { tasks: 100000, monthly: 763.5, annual: 509.0, name: 'Professional 100K' },
      { tasks: 250000, monthly: 1499.0, annual: 999.0, name: 'Professional 250K' },
      { tasks: 500000, monthly: 2599.0, annual: 1799.0, name: 'Team 500K' },
    ];

    const matched = tiers.find((t) => t.tasks >= totalTasks) || tiers[tiers.length - 1];
    const price = billing === 'annual' ? matched.annual : matched.monthly;

    return {
      cost: price,
      tier: `${matched.name} (${matched.tasks.toLocaleString()} tasks)`,
      unitsText: `${totalTasks.toLocaleString()} tasks / mo (${tasksPerRun}/run)`,
    };
  }

  function calcMake(runs, steps, billing) {
    // Make counts every module including trigger as 1 credit (previously "operation")
    const totalCredits = runs * steps;

    if (totalCredits <= 1000) {
      return {
        cost: 0,
        tier: 'Free (1,000 credits, 2 active scenarios)',
        unitsText: `${totalCredits.toLocaleString()} credits / mo`,
      };
    }

    // Dec 2026 Make Core US pricing: $12/mo annual ($16/mo monthly) per 10,000 credits pack
    const packs = Math.ceil(totalCredits / 10000);
    const unitRate = billing === 'annual' ? 12.0 : 16.0;
    const cost = packs * unitRate;

    return {
      cost,
      tier: `Core (${(packs * 10000).toLocaleString()} credits)`,
      unitsText: `${totalCredits.toLocaleString()} credits / mo (${steps}/run)`,
    };
  }

  function calcN8nCloud(runs, _steps, billing) {
    // n8n bills per full workflow execution regardless of step count
    if (runs <= 2500) {
      const cost = billing === 'annual' ? 20.0 : 24.0;
      return {
        cost,
        tier: 'Starter Cloud (2,500 executions)',
        unitsText: `${runs.toLocaleString()} executions / mo (steps unlimited)`,
      };
    }

    if (runs <= 10000) {
      const cost = billing === 'annual' ? 50.0 : 60.0;
      return {
        cost,
        tier: 'Pro Cloud (10,000 executions)',
        unitsText: `${runs.toLocaleString()} executions / mo (steps unlimited)`,
      };
    }

    // Higher Cloud Pro tiers scale with execution packs
    const extraBlocks = Math.ceil((runs - 10000) / 10000);
    const base = billing === 'annual' ? 50.0 : 60.0;
    const cost = base + extraBlocks * (billing === 'annual' ? 40.0 : 48.0);

    return {
      cost,
      tier: `Pro Cloud Scaled (~${(10000 + extraBlocks * 10000).toLocaleString()} execs)`,
      unitsText: `${runs.toLocaleString()} executions / mo (steps unlimited)`,
    };
  }

  function calcHostingerN8n(runs, _steps, billing) {
    // Community Edition n8n ($0 software) on Hostinger KVM VPS
    // KVM 2 (2 vCPU, 8 GB RAM) handles tens of thousands of webhook/AI workflows reliably
    const isHeavy = runs > 10000;
    const promo = isHeavy ? 10.99 : 6.99;
    const monthly = isHeavy ? 16.99 : 11.99;
    const cost = billing === 'annual' ? promo : monthly;

    return {
      cost,
      tier: isHeavy
        ? 'KVM 4 VPS (4 vCPU, 16 GB) + n8n Community'
        : 'KVM 2 VPS (2 vCPU, 8 GB) + n8n Community',
      unitsText: `${runs.toLocaleString()} runs / mo (unmetered — renewal higher)`,
    };
  }

  function calcPabbly(runs, steps, billing) {
    // Trigger + internal filters/routers are free; action steps consume tasks
    const tasksPerRun = Math.max(1, steps - 1);
    const totalTasks = runs * tasksPerRun;

    if (totalTasks <= 100) {
      return {
        cost: 0,
        tier: 'Free (100 tasks)',
        unitsText: `${totalTasks.toLocaleString()} tasks / mo`,
      };
    }

    const tiers = [
      { tasks: 12000, monthly: 19.0, annual: 16.0, name: 'Standard 12K' },
      { tasks: 24000, monthly: 39.0, annual: 33.0, name: 'Pro 24K' },
      { tasks: 50000, monthly: 79.0, annual: 66.0, name: 'Ultimate 50K' },
      { tasks: 150000, monthly: 159.0, annual: 133.0, name: 'Ultimate 150K' },
      { tasks: 500000, monthly: 399.0, annual: 333.0, name: 'Scale 500K' },
    ];

    const matched = tiers.find((t) => t.tasks >= totalTasks) || tiers[tiers.length - 1];
    const cost = billing === 'annual' ? matched.annual : matched.monthly;

    return {
      cost,
      tier: `${matched.name} (${matched.tasks.toLocaleString()} tasks)`,
      unitsText: `${totalTasks.toLocaleString()} tasks / mo (${tasksPerRun}/run)`,
    };
  }

  function formatUSD(amount) {
    if (amount === 0) return '$0';
    return '$' + (Number.isInteger(amount) ? amount.toLocaleString() : amount.toFixed(2));
  }

  function isAffiliateLive() {
    return state.linkConfig && state.linkConfig.mode === 'live';
  }

  function renderDisclosure() {
    const bar = document.getElementById('disclosure-banner-text');
    if (!bar) return;

    if (isAffiliateLive()) {
      bar.innerHTML =
        '<strong>Transparency Note:</strong> FlowBench is reader-supported. Outbound links marked with <strong>*</strong> are affiliate links — if you upgrade through them, we may earn a commission at no extra cost to you. All benchmarks and pricing models are produced independently.';
    } else {
      bar.innerHTML =
        '<strong>Independent Benchmark Mode:</strong> Outbound tool buttons currently point to standard official vendor websites (non-affiliate) while partner links remain paused. All pricing figures are audited from public 2026 vendor tiers.';
    }
  }

  function renderCalculator() {
    const runsVal = document.getElementById('runs-value');
    const stepsVal = document.getElementById('steps-value');
    const listEl = document.getElementById('calc-results');
    const recTextEl = document.getElementById('recommendation-text');
    const recSaveEl = document.getElementById('recommendation-savings');

    if (!listEl) return;

    runsVal.textContent = `${state.runs.toLocaleString()} runs / mo`;
    stepsVal.textContent = `${state.steps} steps / workflow`;

    const suffix = isAffiliateLive() ? ' *' : '';

    const entries = [
      {
        id: 'hostinger',
        name: 'Self-Hosted n8n (Hostinger VPS)',
        cta: `View VPS Setup${suffix}`,
        href: 'go/hostinger/',
        isAnchor: false,
        ...calcHostingerN8n(state.runs, state.steps, state.billing),
      },
      {
        id: 'make',
        name: 'Make.com',
        cta: `Try Make Free${suffix}`,
        href: 'go/make/',
        isAnchor: false,
        ...calcMake(state.runs, state.steps, state.billing),
      },
      {
        id: 'n8n',
        name: 'n8n Cloud',
        cta: `Try n8n Cloud${suffix}`,
        href: 'go/n8n/',
        isAnchor: false,
        ...calcN8nCloud(state.runs, state.steps, state.billing),
      },
      {
        id: 'pabbly',
        name: 'Pabbly Connect',
        cta: `Check Pabbly${suffix}`,
        href: 'go/pabbly/',
        isAnchor: false,
        ...calcPabbly(state.runs, state.steps, state.billing),
      },
      {
        id: 'zapier',
        name: 'Zapier (Baseline)',
        cta: 'Official Pricing',
        href: 'go/zapier/',
        isAnchor: true,
        ...calcZapier(state.runs, state.steps, state.billing),
      },
    ];

    const zapierEntry = entries.find((e) => e.id === 'zapier');
    const maxCost = Math.max(...entries.map((e) => e.cost), 20);

    // Sort cheapest first while keeping Zapier clearly visible by cost
    const sorted = [...entries].sort((a, b) => a.cost - b.cost);
    const cheapest = sorted[0];

    // Pick best managed SaaS (non-VPS, non-Zapier)
    const managedOptions = sorted.filter((e) => e.id !== 'hostinger' && e.id !== 'zapier');
    const bestManaged = managedOptions[0];

    const annualSavingsVsZapier = Math.max(0, Math.round((zapierEntry.cost - cheapest.cost) * 12));
    const managedSavings = Math.max(0, Math.round((zapierEntry.cost - bestManaged.cost) * 12));

    if (recTextEl && recSaveEl) {
      recTextEl.innerHTML = `Lowest total cost: <strong>${cheapest.name} (${formatUSD(cheapest.cost)}/mo)</strong> · Best no-server SaaS: <strong>${bestManaged.name} (${formatUSD(bestManaged.cost)}/mo)</strong>.`;
      recSaveEl.textContent =
        annualSavingsVsZapier > 0
          ? `Save up to $${annualSavingsVsZapier.toLocaleString()}/yr vs. Zapier ($${managedSavings.toLocaleString()}/yr managed)`
          : 'All tiers within starter range';
    }

    listEl.innerHTML = sorted
      .map((item, idx) => {
        const pct = item.cost === 0 ? 4 : Math.max(6, Math.round((item.cost / maxCost) * 100));
        const isWinner = idx === 0;
        const rowClass = [
          'tool-row',
          isWinner ? 'is-winner' : '',
          item.isAnchor ? 'is-anchor' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const badge = isWinner
          ? '<span class="tag tag-winner">Lowest Cost</span>'
          : item.isAnchor
            ? '<span class="tag tag-anchor">Baseline</span>'
            : item.id === bestManaged.id
              ? '<span class="tag tag-muted">Best Managed</span>'
              : '';

        const annualTotal = Math.round(item.cost * 12);
        const billingLabel = state.billing === 'annual' ? 'est./mo (annual)' : 'est./mo (monthly)';

        return `
          <div class="${rowClass}" data-tool="${item.id}">
            <div class="tool-name-wrap">
              <div class="tool-name-line">
                <span class="tool-name">${item.name}</span>
                ${badge}
              </div>
              <span class="tool-tier">${item.tier}</span>
            </div>
            <div class="bar-cell">
              <div class="bar-track" aria-hidden="true">
                <div class="bar-fill" style="width: ${pct}%"></div>
              </div>
              <span class="bar-caption">${item.unitsText}</span>
            </div>
            <div class="price-cell">
              <div class="price-main">${formatUSD(item.cost)}</div>
              <div class="price-sub">${billingLabel} · $${annualTotal.toLocaleString()}/yr</div>
            </div>
            <div>
              <a class="btn ${isWinner ? 'btn-primary' : 'btn-secondary'} btn-sm" href="${item.href}" target="_blank" rel="noopener sponsored">${item.cta}</a>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function bindControls() {
    const runsSlider = document.getElementById('runs-slider');
    const stepsSlider = document.getElementById('steps-slider');
    const presetButtons = document.querySelectorAll('.preset-btn');
    const billingButtons = document.querySelectorAll('.toggle-btn');

    if (runsSlider) {
      runsSlider.addEventListener('input', (e) => {
        state.runs = Number(e.target.value);
        presetButtons.forEach((b) => b.classList.remove('active'));
        renderCalculator();
      });
    }

    if (stepsSlider) {
      stepsSlider.addEventListener('input', (e) => {
        state.steps = Number(e.target.value);
        presetButtons.forEach((b) => b.classList.remove('active'));
        renderCalculator();
      });
    }

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.runs = Number(btn.dataset.runs);
        state.steps = Number(btn.dataset.steps);
        if (runsSlider) runsSlider.value = String(state.runs);
        if (stepsSlider) stepsSlider.value = String(state.steps);
        presetButtons.forEach((b) => b.classList.toggle('active', b === btn));
        renderCalculator();
      });
    });

    billingButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.billing = btn.dataset.billing;
        billingButtons.forEach((b) => b.classList.toggle('active', b === btn));
        renderCalculator();
      });
    });
  }

  async function init() {
    bindControls();
    try {
      const res = await fetch('data/affiliate-links.json', { cache: 'no-store' });
      if (res.ok) {
        state.linkConfig = await res.json();
      }
    } catch (_err) {
      state.linkConfig = { mode: 'content_only' };
    }
    renderDisclosure();
    renderCalculator();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
