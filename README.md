# Zakat Ledger

Local web app for annual family Zakat: per-member assets & deductions in any currency, individual Nisab checks, combined payment pool, carry-over between Gregorian years, history, CSV/print export.

```
npm start      # http://127.0.0.1:3000  (PORT, ZAKAT_DB env vars optional)
npm test       # calculation engine checks
```

Requires Node 22.13+ (uses built-in `node:sqlite`; no npm dependencies). Data lives in `zakat.db` — copy it to back up.
Market FX / gold / silver rates come from the free fawazahmed0 currency-api, with ECB (Frankfurter) and Binance PAXG fallbacks for earlier dates; use a manual rate only when a date has no data.
