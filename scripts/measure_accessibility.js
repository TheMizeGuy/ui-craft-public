// Run in the test page. The browser owner enables downloads only when policy permits.
async function measureAccessibility({ allowDownload = false } = {}) {
  const unavailable = (reason) => ({ status: 'unavailable', reason });
  async function bounded(task, ms) {
    let timer;
    try {
      return await Promise.race([task, new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('Timed out')), ms);
      })]);
    } finally {
      clearTimeout(timer);
    }
  }
  let source = 'page';

  if (typeof window.axe?.run !== 'function') {
    if (allowDownload !== true) return unavailable('No local axe-core and downloads disabled');
    if (window.axe != null) return unavailable('Page already uses the axe name');

    const version = '4.14.1';
    const integrity = 'sha384-xt1SFg49QaDwsyt0Xfs2XAyBtYPClXl3X2q5OOLeGAUmq9jZTYIMdztpF99WdhiH';
    const script = document.createElement('script');
    let url;
    try {
      const request = new Request(`https://cdn.jsdelivr.net/npm/axe-core@${version}/axe.min.js`, {
        integrity, credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error',
        signal: AbortSignal.timeout(12000),
      });
      if (request.integrity !== integrity) return unavailable('No download integrity support');
      const response = await fetch(request);
      if (!response.ok) return unavailable(`axe-core download failed (HTTP ${response.status})`);
      // Only a complete, verified download can become executable.
      url = URL.createObjectURL(await response.blob());
      if (window.axe != null) return unavailable('Page claimed the axe name during download');
      script.src = url;
      await bounded(new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      }), 12000);
    } catch {
      return unavailable('axe-core download or execution blocked, timed out or failed integrity verification');
    } finally {
      script.onload = script.onerror = null;
      script.remove();
      if (url) URL.revokeObjectURL(url);
    }
    if (window.axe?.version !== version || typeof window.axe.run !== 'function') {
      return unavailable(`Expected axe-core ${version} did not load`);
    }
    source = 'download';
  }

  const engine = window.axe;
  if (typeof engine.version !== 'string' || !engine.version.trim()) {
    return unavailable('No axe-core version available');
  }
  const summarize = ({ id, impact, help, nodes }) => ({
    id, impact, help, count: nodes.length,
    nodes: nodes.map(({ target, failureSummary }) => ({ target, summary: failureSummary })),
  });
  try {
    const results = await bounded(engine.run(document, { resultTypes: ['violations', 'incomplete'] }), 30000);
    if (results.testEngine?.name !== 'axe-core' || results.testEngine.version !== engine.version) {
      return unavailable('Result did not identify the expected axe-core engine');
    }
    return {
      status: 'complete', source, version: engine.version,
      violations: results.violations.map(summarize),
      incomplete: results.incomplete.map(summarize),
    };
  } catch {
    return unavailable('axe-core failed or exceeded the 30-second scan limit');
  }
}
