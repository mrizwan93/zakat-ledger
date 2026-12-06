import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchFx } from './public/rates.js';

// Primary source has no data before 2024-03; the fallback composes gold (PAXG/USD) with ECB FX.
test('fetchFx falls back to PAXG + ECB for dates the primary source lacks', async () => {
  const day = Date.parse('2023-04-13T00:00:00Z');
  globalThis.fetch = async url => {
    const ok = body => ({ ok: true, json: async () => body });
    if (url.includes('binance')) return ok([[day, '2025', '2049', '2025', '2043.00']]);
    if (url.includes('frankfurter')) return ok({ rates: { GBP: 0.8 } });
    return { ok: false, status: 404 };
  };
  assert.equal(await fetchFx('XAU', 'GBP', '2023-04-13'), 2043 * 0.8);
  assert.equal(await fetchFx('GBP', 'USD', '2023-04-13'), 1 / 0.8);
  await assert.rejects(fetchFx('XAG', 'GBP', '2023-04-13'), /Use a manual rate/);
});
