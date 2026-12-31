(function () {
  'use strict';

  async function resolveRedirect(programKey, fallbackUrl) {
    const statusEl = document.getElementById('redirect-status');
    const linkEl = document.getElementById('fallback-link');
    let targetUrl = fallbackUrl;

    try {
      const res = await fetch('../../data/affiliate-links.json', { cache: 'no-store' });
      if (res.ok) {
        const cfg = await res.json();
        const prog = cfg.programs && cfg.programs[programKey];
        if (prog) {
          const useAffiliate =
            cfg.mode === 'live' &&
            prog.status === 'active' &&
            typeof prog.affiliate_url === 'string' &&
            prog.affiliate_url.trim().startsWith('http');

          targetUrl = useAffiliate ? prog.affiliate_url.trim() : prog.official_url || fallbackUrl;
          if (statusEl) {
            statusEl.textContent = `Forwarding you to ${prog.name}...`;
          }
        }
      }
    } catch (_err) {
      targetUrl = fallbackUrl;
    }

    if (linkEl) {
      linkEl.href = targetUrl;
      linkEl.textContent = targetUrl;
    }

    window.location.replace(targetUrl);
  }

  window.flowbenchRedirect = resolveRedirect;
})();
