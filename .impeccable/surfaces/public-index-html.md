---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: ["public/app.js","public/style.css"]
---

# Zakat Ledger app (all views)

Scope: the whole single-page app in `public/` (This year, Record payment, Family & wealth incl. bulk balance entry, Past years, Settings, dialogs, first-run, error, print). Visitor mode: **Operate**. Desktop first.

Audience/job: the owner alone, often straight after making a transfer: record it, see what is left. Once a year: create the year, enter balances, set Nisab.

Content: real family data at runtime; mocks and docs use synthetic data only. Constraints: no npm dependencies, plain ES modules, calc.js rules untouched, all 38 findings in `.impeccable/critique/2026-12-02T15-29-49Z__public-index-html.md` resolved. Tone: calm progress ("left to give", "carried to 2027"); red only for real errors.

Navigation (user-confirmed): top bar with This year / Family & wealth / Past years; Settings as a small link beside the year picker; Record payment always at the far right; key P opens it. First run shows the onboarding page (hero + How it works steps + What you can rely on facts + single CTA) instead of the shell; see DESIGN.md "First-run page".

Unresolved: final face choice within the system sans register; dark-theme values; Past years presentation.

## Direction contract

THESIS: Every payment is a counterfoil that states the balance brought forward, the gift, and the balance carried forward, so the year reads as a stack of stubs drawn down to nothing left. Refuses the admin-panel default: sidebar of data types, four KPI tiles, one wide table.

OWN-WORLD: Pale security-tint ground (green-grey, very light), bank-blue print for the top bar, headings and key figures, white stubs with a dashed perforated left edge, stub-grey secondary text, muted brick red reserved for errors. One sober workhorse sans with tabular figures. Flat paper surfaces with a soft, offset shadow on stubs only; no textures, patterns, gradients, or ornament.

STORY: The owner sees what is left to give, understands how it was reached (this year + carried in − given), records a payment in seconds, and watches the carried-forward figure fall as they type. Year setup is a short checklist with progress, never a false result.

FIRST VIEWPORT: Blue top bar: app name, three nav items, then Settings, year picker, Record payment (far right). Left two-thirds: year line with Nisab, "Left to give" at display scale, the sum line, a slim progress bar, a Needs attention list when anything is missing, then the members table. Right column: "Payments" stub stack, a dashed blank New stub on top whose button is the primary action, newest stub below. Signature interaction: the blank stub opens in place as the payment form with b/f prefilled and c/f recomputing live per keystroke; on save the stub settles into the stack and Left to give updates.

FORM: Counterfoil (cheque-book stubs), position 1 of 7 on the grounded list (chosen from the safer round as the pick); seed:b2ba304ca745122e

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
