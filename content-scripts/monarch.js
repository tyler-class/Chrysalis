/**
 * Monarch Money content script — runs on app.monarch.com.
 * Reads session token from localStorage and handles GraphQL requests for accounts/balances.
 */

// This file is loaded into the Monarch tab twice: automatically (manifest content_scripts) and
// again on demand before Chrysalis talks to Monarch (for tabs opened before an install or
// reload, which Chrome doesn't inject into). Everything is wrapped so a second copy doesn't
// redeclare these constants, and it stops early while an earlier copy is still connected to the
// extension, so only one copy ever answers messages.
(() => {
  // Balance helpers come first and touch no browser APIs, so tests can load them under Node.
  function parseOptionalBalance(value) {
    if (value == null) return null;
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    const s = String(value)
      .replace(/[,$]/g, '')
      .replace(/[−–—]/g, '-')
      .trim();
    const match = s.match(/-?\d+(?:\.\d+)?/);
    if (!match) return null;
    const n = Number(match[0]);
    if (!Number.isFinite(n)) return null;
    return /^\(.*\)$/.test(s) ? -Math.abs(n) : n;
  }

  function accountBalance(node) {
    const current = parseOptionalBalance(node?.currentBalance);
    const display = parseOptionalBalance(node?.displayBalance);
    // Manual investment accounts set to "Track holdings manually": currentBalance can be a
    // stale value Monarch no longer updates, while displayBalance is the holdings total the
    // app shows (issue #31).
    if (node?.manualInvestmentsTrackingMethod === 'holdings' && display != null) return display;
    if (current == null) return display == null ? 0 : display;
    // Some Monarch account types can report currentBalance as zero while
    // displayBalance is the USD value shown in the app.
    if (current === 0 && display != null && display !== 0) return display;
    return current;
  }

  // Under Node (tests), export the helpers and stop: the rest needs the browser.
  if (typeof module === 'object' && module.exports) {
    module.exports = { parseOptionalBalance, accountBalance };
    return;
  }

  const loaded = globalThis.__chrysalisMonarchScript;
  if (loaded && loaded.isConnected()) return;
  globalThis.__chrysalisMonarchScript = {
    // After the extension reloads or updates, an old copy's chrome.runtime is cut off.
    isConnected: () => {
      try { return !!(chrome.runtime && chrome.runtime.id); } catch (_) { return false; }
    },
  };

  const MONARCH_GRAPHQL = 'https://api.monarch.com/graphql';
  const MONARCH_GRAPHQL_LEGACY = 'https://api.monarchmoney.com/graphql';
  const MONARCH_ORIGIN = 'https://app.monarch.com';
  const MONARCH_CLIENT_VERSION = 'v1.0.2489';
  const FETCH_TIMEOUT_MS = 15000;


  function getMonarchDeviceUuid() {
    try {
      const v = localStorage.getItem('monarchDeviceUUID');
      return (v && typeof v === 'string' && v.trim()) ? v.trim() : null;
    } catch (_) {}
    return null;
  }

  async function fetchWithTimeout(url, options, timeoutMs = FETCH_TIMEOUT_MS) {
    const ctrl = new AbortController();
    const id = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: ctrl.signal });
      clearTimeout(id);
      return res;
    } catch (e) {
      clearTimeout(id);
      if (e.name === 'AbortError') throw new Error('Request timed out');
      throw e;
    }
  }

  function buildMonarchHeaders(csrftoken) {
    const headers = {
      'Content-Type': 'application/json',
      'Client-Platform': 'web',
      'Monarch-Client': 'monarch-core-web-app-graphql',
      'Monarch-Client-Version': MONARCH_CLIENT_VERSION,
      Origin: MONARCH_ORIGIN,
    };
    const deviceUuid = getMonarchDeviceUuid();
    if (deviceUuid) headers['Device-Uuid'] = deviceUuid;
    if (csrftoken) headers['X-Csrftoken'] = csrftoken;
    return headers;
  }

  async function getMonarchCSRFToken() {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ type: "GET_MONARCH_CSRF_TOKEN", url: MONARCH_ORIGIN }, (response) => {
        if (!response || !response.success) {
          resolve(null);
          return;
        }
        resolve(response.token);
      });
    });
  }

  async function graphqlRequestWithAuth(query, variables = {}) {
    for (const graphqlUrl of [MONARCH_GRAPHQL, MONARCH_GRAPHQL_LEGACY]) {
      let res;
      const csrftoken = await getMonarchCSRFToken();
      try {
        res = await fetchWithTimeout(
            graphqlUrl,
            {
              method: 'POST',
              credentials: 'include',
              headers: buildMonarchHeaders(csrftoken),
              body: JSON.stringify({ query, variables }),
            },
            FETCH_TIMEOUT_MS);
      } catch (e) {
        if (e.message === 'Request timed out') continue;
        return { error: e.message || String(e) };
      }
      if (res.ok) {
        const json = await res.json();
        if (json.errors && json.errors.length) continue;
        return { data: json.data };
      }
      if (res.status === 401) continue;
      const text = await res.text();
      return { error: `HTTP ${res.status}: ${text.slice(0, 200)}` };
    }
    return { error: "Monarch didn't accept the sign-in. Refresh the Monarch tab and try again." };
  }

  const CHECK_AUTH_QUERY = 'query CheckAuth { accounts { id } }';

  const GET_ACCOUNTS_QUERY = `
  query GetAccounts {
    accounts {
      id
      displayName
      currentBalance
      displayBalance
      manualInvestmentsTrackingMethod
      type { name }
      isHidden
    }
  }
  `;

  function describeValue(val) {
    if (val == null) return 'null';
    if (typeof val !== 'string') return typeof val;
    const s = val.trim();
    if (s.length === 0) return 'empty string';
    let shape = 'string, length ' + s.length;
    if (s.startsWith('eyJ')) shape += ', starts with eyJ (JWT-like)';
    else if (s.startsWith('{')) {
      try {
        const o = JSON.parse(s);
        if (o && typeof o === 'object') {
          const keys = Object.keys(o).slice(0, 15);
          shape += ', JSON with keys: ' + keys.join(', ');
        }
      } catch (_) {}
    }
    return shape;
  }

  function diagnoseStorage() {
    const report = { url: location.href, local: [], session: [], cookies: [] };
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const val = localStorage.getItem(key);
        report.local.push({ key, valueShape: describeValue(val) });
      }
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        const val = sessionStorage.getItem(key);
        report.session.push({ key, valueShape: describeValue(val) });
      }
      document.cookie.split(';').forEach((part) => {
        const eq = part.indexOf('=');
        if (eq === -1) return;
        const name = part.slice(0, eq).trim();
        const val = part.slice(eq + 1).trim();
        report.cookies.push({ name, valueShape: describeValue(val) });
      });
    } catch (e) {
      report.error = String(e.message || e);
    }
    return report;
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    const handle = async () => {
      if (message.type === 'DIAGNOSE_STORAGE') {
        return { success: true, report: diagnoseStorage() };
      }

      if (message.type === 'CHECK_AUTH') {
        // The smallest signed-in request: Monarch only answers it for a signed-in session.
        const result = await graphqlRequestWithAuth(CHECK_AUTH_QUERY);
        return result.error ? { success: false, error: result.error } : { success: true };
      }

      if (message.type === 'FETCH_ACCOUNTS') {
        const result = await graphqlRequestWithAuth(GET_ACCOUNTS_QUERY);
        if (result.error) return { success: false, error: result.error };
        const data = result.data;
        const rawAccounts = data?.accounts ?? [];
        const accounts = (Array.isArray(rawAccounts) ? rawAccounts : [])
          .filter((node) => !node.isHidden)
          .map((node) => ({
            id: node.id,
            name: node.displayName || node.id,
            displayBalance: accountBalance(node),
            type: node.type?.name,
            // Monarch exposes these fields, but nothing in Chrysalis reads them and
            // GET_ACCOUNTS_QUERY doesn't request them (so they were always undefined).
            // Kept for future features; to use one, add it to the query too, e.g.
            // `subtype { name }`, `institution { name }`, `isAsset`.
            // subtype: node.subtype?.name,
            // institution: node.institution?.name,
            // isAsset: node.isAsset,
          }));
        return { success: true, accounts };
      }

      if (message.type === 'FETCH_BALANCES') {
        const accountIds = message.accountIds || [];
        if (accountIds.length === 0) return { success: true, accounts: [] };
        const result = await graphqlRequestWithAuth(GET_ACCOUNTS_QUERY);
        if (result.error) return { success: false, error: result.error };
        const data = result.data;
        const rawAccounts = data?.accounts ?? [];
        const allNodes = Array.isArray(rawAccounts) ? rawAccounts : [];
        const visible = allNodes.filter((node) => !node.isHidden);
        const idSet = new Set(accountIds);
        const accounts = visible
          .filter((node) => idSet.has(node.id))
          .map((node) => ({
            id: node.id,
            name: node.displayName || node.id,
            balance: accountBalance(node),
          }));
        return { success: true, accounts };
      }

      return null;
    };

    handle().then(sendResponse);
    return true;
  });
})();
