# Zakat Ledger

Local web app for annual family Zakat: per-member assets & deductions in any currency, individual Nisab checks, combined payment pool, carry-over between Gregorian years, history, CSV/print export.

```
npm start      # http://127.0.0.1:3000  (PORT, ZAKAT_DB env vars optional)
npm test       # calculation engine checks
```

Requires Node 22.13+ (uses built-in `node:sqlite`; no npm dependencies). Data lives in `zakat.db` — copy it to back up.
Market FX / gold / silver rates come from the free fawazahmed0 currency-api, with ECB (Frankfurter) and Binance PAXG fallbacks for earlier dates; use a manual rate only when a date has no data.

## Privacy and security

- Single-user and local only: the server binds to `127.0.0.1` and rejects any other `Host` header (DNS-rebinding guard). There are no accounts and no sync.
- Your data never leaves the machine. The only outbound requests are anonymous rate lookups to the APIs above. A Content-Security-Policy restricts the page to its own scripts and those APIs, and forbids framing.
- `zakat.db*` and `zakat-backup-*.db` are git-ignored. Never commit them: they hold your family's financial records.
