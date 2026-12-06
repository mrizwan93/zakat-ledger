// Market rates.
// Primary: the free, key-less fawazahmed0 currency-api (daily snapshots from 2024-03-02 onward,
// includes metals: xau (gold) and xag (silver) priced per troy ounce).
// Fallback for dates it doesn't cover: ECB reference rates via Frankfurter (1999 onward) for
// currencies, and the PAXG/USDT daily close from Binance's public market data (Sept 2020 onward)
// for gold. One PAXG is backed by one troy ounce of gold, so it tracks spot within a fraction of a percent.
import { TROY_OUNCE_GRAMS } from './calc.js';

const cache = new Map();
const today = () => new Date().toISOString().slice(0, 10);
const memo = (key, fn) => {
  if (!cache.has(key)) cache.set(key, fn().catch(e => { cache.delete(key); throw e; }));
  return cache.get(key);
};

async function getJson(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

function table(code, tag) {
  return memo(`${code}@${tag}`, async () => {
    for (const url of [
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${tag}/v1/currencies/${code}.json`,
      `https://${tag}.currency-api.pages.dev/v1/currencies/${code}.json`,
    ]) {
      try { return (await getJson(url))[code]; } catch { /* try fallback */ }
    }
    throw new Error('no data');
  });
}

// Value of 1 unit of `code` in US dollars on `date`, from the fallback sources.
function usdValue(code, date) {
  if (code === 'usd') return 1;
  return memo(`usd:${code}@${date}`, async () => {
    if (code === 'xau') {
      const start = Date.parse(`${date}T00:00:00Z`);
      const k = await getJson(`https://data-api.binance.vision/api/v3/klines?symbol=PAXGUSDT&interval=1d&startTime=${start}&limit=1`);
      // Only accept the candle for that exact day (the API returns the next available one otherwise).
      if (!k[0] || k[0][0] !== start) throw new Error('no gold price');
      return Number(k[0][4]);
    }
    const C = code.toUpperCase();
    const r = await getJson(`https://api.frankfurter.dev/v1/${date}?base=USD&symbols=${C}`);
    if (!r.rates?.[C]) throw new Error('no rate');
    return 1 / r.rates[C];
  });
}

// 1 unit of `from` = result units of `to`, on `date` (YYYY-MM-DD; blank/future = latest).
export async function fetchFx(from, to, date) {
  if (from === to) return 1;
  const f = from.toLowerCase(), t = to.toLowerCase();
  const tag = !date || date >= today() ? 'latest' : date;
  const rate = await table(f, tag).then(tb => tb[t], () => undefined);
  if (rate) return rate;
  if (tag !== 'latest') {
    try { return (await usdValue(f, date)) / (await usdValue(t, date)); } catch { /* fall through */ }
  }
  throw new Error(`No market rate for ${from.toUpperCase()}→${to.toUpperCase()} on ${date || 'today'}. Use a manual rate.`);
}

// Spot price per gram of pure metal ('xau' | 'xag') in `ccy`.
export const fetchMetalPerGram = async (metal, ccy, date) =>
  (await fetchFx(metal, ccy, date)) / TROY_OUNCE_GRAMS;
