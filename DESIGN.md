---
name: Zakat Ledger
description: A private family Zakat ledger where every payment is a counterfoil drawing the year down to nothing left.
colors:
  bank-blue: "#16324f"
  bank-blue-light: "#23507a"
  on-blue: "#ffffff"
  on-blue-soft: "#c9d8e6"
  security-tint: "#eef3ee"
  stub-white: "#ffffff"
  paper-wash: "#f6f9f6"
  tint-wash: "#e2ebe4"
  ink: "#1d2a33"
  stub-grey: "#56655f"
  rule: "#d4ded7"
  rule-strong: "#b9c7bf"
  field-border: "#84958d"
  perforation: "#9fb0a7"
  pencil: "#5f6b66"
  pencil-wash: "#eef1ef"
  settled-green: "#24614a"
  settled-wash: "#e1efe7"
  caution-ochre: "#7a5a10"
  brick: "#9c3826"
  brick-wash: "#f8e6e1"
  focus-blue: "#1f63b5"
  lifted-blue: "#2c5f8f"
  lifted-blue-hover: "#3a74ab"
  toast-paper: "#dce8f4"
  brick-soft: "#f2a593"
  brick-ink: "#2a100a"
  brick-ink-deep: "#1a0d0a"
  print-rule: "#bbb"
  backdrop: "rgb(14 30 45 / .42)"
typography:
  display:
    fontFamily: "Public Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(44px, 5.2vw, 76px)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.4
  headline-lg:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 700
  title-lg:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
  title-sm:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
  lead:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
  total:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
  small:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
  meta:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 600
rounded:
  hairline: "2px"
  xs: "4px"
  md: "6px"
  lg: "10px"
  pill: "99px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "32px"
  4xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.bank-blue}"
    textColor: "{colors.on-blue}"
    rounded: "{rounded.md}"
    padding: "7px 14px"
    height: "38px"
  button-primary-hover:
    backgroundColor: "{colors.bank-blue-light}"
  button-secondary:
    backgroundColor: "{colors.stub-white}"
    textColor: "{colors.bank-blue}"
    rounded: "{rounded.md}"
    padding: "7px 14px"
    height: "38px"
  button-secondary-hover:
    backgroundColor: "{colors.paper-wash}"
  button-ghost-hover:
    backgroundColor: "{colors.tint-wash}"
  button-danger:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.on-blue}"
    rounded: "{rounded.md}"
  input:
    backgroundColor: "{colors.stub-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "9px 11px"
    height: "40px"
  stub:
    backgroundColor: "{colors.stub-white}"
    rounded: "{rounded.md}"
    padding: "14px 16px 14px 18px"
  panel:
    backgroundColor: "{colors.stub-white}"
    rounded: "{rounded.md}"
  topbar:
    backgroundColor: "{colors.bank-blue}"
    textColor: "{colors.on-blue}"
    height: "64px"
  tag-ok:
    backgroundColor: "{colors.settled-wash}"
    textColor: "{colors.settled-green}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
  tag-pencil:
    backgroundColor: "{colors.pencil-wash}"
    textColor: "{colors.pencil}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
  chip:
    backgroundColor: "{colors.tint-wash}"
    rounded: "{rounded.pill}"
    padding: "3px 4px 3px 10px"
---

# Design System: Zakat Ledger

## Overview

**Creative North Star: "The Counterfoil"**

The app is a cheque book's stub stack. Every payment is a counterfoil that states the balance brought forward, the amount given and the balance carried forward, so the year reads as a column of stubs drawn down to nothing left. The page itself is security-tint paper: a very pale green-grey ground, bank-blue print for the top bar, headings and key figures, and white stubs with a dashed, perforated left edge.

It is an operating tool for one person at a desktop. Density is moderate and calm: one large figure (left to give), one sentence of arithmetic beneath it, a slim progress meter, then tables and the stub stack. Nothing is decorative. Colour carries status only, and brick red appears only for real errors. The tone is calm progress, not alarm.

What it refuses: the admin-panel default of a sidebar of data types, a row of KPI tiles and one wide table. There are no textures, patterns, gradients or ornament, and no hue beyond the blue print, the status washes and the reserved brick.

**Key Characteristics:**
- One workhorse sans (Public Sans, self-hosted variable) with tabular figures everywhere.
- Bank-blue print on a pale security-tint ground; white paper surfaces.
- The stub: a white counterfoil with a 2px dashed perforated left edge and a Before / Given / After ledger column.
- One sum line that shows how the headline figure was reached.
- Pencil grey for anything provisional or not yet entered.
- Flat surfaces; the only soft shadow belongs to stubs and floating feedback.

## Colors

A restrained bank-blue on security-tint palette, with low-chroma status washes and one reserved brick red. Every colour has a dark-theme twin under `prefers-color-scheme: dark` (values in the sidecar).

### Primary
- **Bank Blue** (bank-blue): the print colour. Top bar, primary buttons, headings, the display figure, the After balance on stubs, the progress meter fill, the left edge of an open stub form.
- **Light Bank Blue** (bank-blue-light): hover for primary buttons, links, text-link buttons, the caret, the selection wash.

### Neutral
- **Security Tint** (security-tint): the page ground. Never used for cards.
- **Stub White** (stub-white): stubs, panels, tables, inputs, dialogs.
- **Paper Wash** (paper-wash): table header rows, the ledger block inside an open stub form, hover on secondary buttons.
- **Tint Wash** (tint-wash): the meter track, ghost-button hover, chips, inline code, neutral tags.
- **Ink** (ink): body text.
- **Stub Grey** (stub-grey): secondary text, table header labels, stub serials, the + and − operators in the sum line.
- **Rule** and **Strong Rule** (rule, rule-strong): hairline dividers and panel borders; the strong rule marks totals, secondary button borders and empty states.
- **Field Border** (field-border): input and select strokes. It is darker than the rules so fields read as fields.
- **Perforation** (perforation): the dashed left edge of every stub, the dashed outline of pencil tags, input hover.
- **Pencil** and **Pencil Wash** (pencil, pencil-wash): provisional and not-yet-entered states, plus placeholders.

### Status
- **Settled Green** on **Settled Wash**: Above Nisab tags and the "fully given" note.
- **Caution Ochre**: Needs-attention icons, stale-value meta, stub flags, field notes.
- **Brick** on **Brick Wash**: real errors only. That means form errors, invalid fields, destructive buttons and error toasts.
- **Focus Blue** (focus-blue): 2px focus outlines. In the top bar the outline turns white.

### Fixed-value overrides
- **Lifted Blue** (lifted-blue, lifted-blue-hover): dark-theme primary button fill and hover, lifted so it reads against the dark bar.
- **Toast Paper** (toast-paper): dark-theme toast fill; error toasts use **Brick Soft** with **Brick Ink** text. **Brick Ink Deep** is the dark-theme danger-button label.
- **Print Rule** (print-rule): stub and table borders in print, where shadows drop.
- **Backdrop** (backdrop): the dim behind drawers and modals.

### Named Rules
**The Brick Is Reserved Rule.** Brick red means something is wrong or destructive. It never marks "unpaid", "below Nisab" or "left to give". Those are calm states, shown in print blue, grey or pencil.

**The One Print Rule.** Bank blue is the only hue that carries emphasis. The green and ochre washes are status labels, never decoration, and no new hue joins without a status to carry.

**The Pencil Rule.** Anything provisional (an unentered account, a partial member, a hero figure that rests on missing balances) is written in pencil grey and labelled ("Provisional", "Above Nisab so far"). It never borrows the final colours.

## Typography

**Display Font:** Public Sans (fallback: system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Public Sans
**Label Font:** Public Sans

**Character:** One sober, civic workhorse sans, self-hosted as a variable woff2 (latin and latin-ext subsets). Hierarchy comes from size and weight steps (500, 600, 650, 700, 750), never from a second face. `font-variant-numeric: tabular-nums` is set on body and on every input, so figures line up in columns and on stubs.

### Hierarchy
- **Display** (750, clamp(44px, 5.2vw, 76px), line-height 1, -0.03em): the left-to-give figure only, followed by a 20px/600 grey label ("left to give").
- **Headline** (700, 28px, 1.2, -0.015em): page titles. The first-run and error screens use 36px.
- **Title** (700, 18–20px): section heads, drawer titles, person cards. Panel heads drop to 15px.
- **Body** (400, 15px, 1.5): running text and inputs. The sum line is 15.5px with 650-weight figures.
- **Small** (13–14px): meta, hints, stub detail, the stub ledger column.
- **Label** (600, 12.5px): table header cells, stub serials, tags. Sentence case, no tracking beyond 0.01em.

### Named Rules
**The Tabular Rule.** Every figure is set in tabular numerals, and money columns are right-aligned. A number that wobbles out of its column is a bug.

**The One Figure Rule.** Display scale belongs to one number per screen: what is left to give. Other figures top out at 16–20px bold.

## Layout

Desktop first, with a 1440px max content width and 32px gutters. The This-year view is a two-column grid: a fluid main column (summary, Needs attention, members table) and a 380px right column for the stub stack, with a 40px gap. On desktop the stub column is sticky (top 88px) and scrolls internally.

Vertical rhythm comes from an 8px base with 4px half-steps: 12px inside stacks, 16–20px panel padding, 24px before page heads, 32px between major sections, 64px bottom padding.

Breakpoints:
- **1100px**: the grid collapses to one column, the stub stack becomes static, gutters drop to 20px.
- **760px**: the top bar wraps and the nav moves to a horizontally scrolling third row. Text links such as Settings collapse to icons and keep accessible names. Form rows become single-column. The members table becomes stacked rows. Each stub stacks its ledger column under the details.

Print hides the chrome, flattens everything to white, and lays stubs out two-up with borders instead of shadow.

## Elevation & Depth

The system is flat paper. Panels, tables and person cards sit on the ground with a 1px rule border and no shadow. The one resting shadow belongs to the stubs, which are the paper that gets torn off. Floating feedback (toasts) borrows the same shadow, and dialogs take a deeper one because they sit over a backdrop.

### Shadow Vocabulary
- **Stub lift** (`0 1px 2px rgb(22 50 79 / .06), 0 4px 14px rgb(22 50 79 / .07)`; dark: `0 1px 2px rgb(0 0 0 / .3), 0 6px 18px rgb(0 0 0 / .25)`): stubs and toasts.
- **Dialog** (`0 24px 60px rgb(10 25 40 / .3)` over a `rgb(14 30 45 / .42)` backdrop): drawers and modals.

### Named Rules
**The Only-Stubs-Lift Rule.** A resting surface gets a shadow only if it is a stub. Panels use a border. A new card type does not earn a shadow.

## Shapes

Corners are slightly softened at 6px on buttons, inputs, panels, stubs and toasts. Tags and keyboard hints use 4px. Centred modals use 10px; the 3px nav underline caps at 2px. Pills (99px) are reserved for the progress meter and removable chips. Drawers are square, since they are full-height sheets.

Lines carry the meaning. Solid hairlines separate rows. A strong rule closes a total. Dashed lines mean unfinished or detachable: the 2px dashed perforated edge on every stub, the 1.5px dashed outline of the blank New stub, the dashed outline of pencil tags, dashed empty states, and dashed borders on bulk-entry inputs still to be filled.

**The Dash Means Open Rule.** A dashed edge marks something perforated, blank or not yet entered. Finished data uses solid lines.

## Components

### Buttons
Quiet and sturdy, with 600-weight labels.
- **Shape:** gently rounded (6px), 38px minimum height, 7px 14px padding. Small is 32px, large is 46px.
- **Primary:** bank-blue fill with white text. Hover moves to light bank blue. In dark mode the fill is a lifted blue so it stays visible against the dark bar.
- **Secondary (default):** white with a strong-rule border and bank-blue text. Hover gives a paper-wash fill and a light-blue border.
- **Ghost:** transparent. Hover gives a tint wash.
- **Danger:** brick fill, used only to confirm a destructive action.
- **Icon button:** 32px square and transparent, with stub-grey 18px stroked line icons (inline SVG, 1.7 stroke). Hover gives a tint wash and blue icon; danger variants turn brick on hover. Icons are always shown at full strength, never dimmed until hover.
- **Transitions:** background, border and shadow over 150ms ease-out.

### Tags
- **Style:** 4px corners, 12.5px/600, 2px 8px padding.
- **Variants:** neutral (tint wash, grey), ok (settled wash, green), pencil (pencil wash, pencil text, 1px dashed perforation outline) for Provisional and "so far" states.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** stub white on the security-tint ground.
- **Shadow Strategy:** none; see Elevation.
- **Border:** 1px rule. Needs-attention uses the strong rule.
- **Internal Padding:** 12–16px for list rows, 16–24px for person cards and form panels.

### Inputs / Fields
- **Style:** white fill, 1px field-border stroke, 6px corners, 9px 11px padding, 40px minimum height, 15px tabular text. Labels sit above at 13.5px/600. Placeholders are pencil.
- **Hover:** the border moves to perforation.
- **Focus:** a 2px focus-blue outline with no offset, and the border turns focus blue.
- **Error:** a brick border plus a 1px brick ring, with a brick message below.
- Number fields have no spin buttons, because amounts are typed, not nudged.

### Navigation
A sticky 64px bank-blue top bar: the app name (700, 18px), three nav items (600, 15px, soft on-blue text), then Settings, the year picker and the Record payment call to action at the far right. The current page gets white text and a 3px white underline flush with the bar's bottom edge. The year picker is a translucent white-on-blue select whose options use theme colours. The call to action is inverted (white fill, blue text) and carries a P keyboard hint.

### Stub (signature component)
The counterfoil. A white card with 6px corners, the stub-lift shadow and a 2px dashed perforation left edge. On the left: a 12.5px grey serial (`No. 2026·005`, year·sequence), then the payee in 650-weight bank blue, then grey meta (date · category · method). Edit and delete icon buttons sit underneath. On the right, behind a 1px rule, a ledger column of at least 128px reads Before / Given / After. After is separated by a hairline and set in 750-weight bank blue.

- **Stack:** newest first in a 380px column, 10px apart. A blank **New stub** sits on top: transparent, with a 1.5px dashed strong-rule outline and its own Record payment button. Under the head sits a filter row — name, paid-from, paid-to — that narrows the stack and reads out the filtered count and total given.
- **Open as form:** the blank stub opens in place as the payment form. Its perforated edge turns bank blue, it enters over 320ms (fade and 6px drop), and the ledger column moves into a paper-wash block where After recomputes on every keystroke. The amount input is 20px/700 bank blue.
- **Settle:** on save, the new stub drops 8px into the stack and gains its shadow over 320ms, while the meter animates from its old width. Both use `cubic-bezier(.16, 1, .3, 1)` and collapse under reduced motion.

### Sum line and meter
One line of arithmetic under the display figure: "£X this year + £Y carried from 2025 − £Z given". Figures are 650-weight ink and the operators are stub grey. Each term links to its source through a dotted underline. Beneath it sits an 8px pill meter (tint track, bank-blue fill, 500ms width transition) with a grey "59% given · £a of £b" readout.

### Logo
- **Mark:** two counterfoil stubs, the front one with a notched (perforated) left edge and three balance lines getting shorter, i.e. the year drawn down. One colour, drawn in `currentColor` with masked cut-outs, so it sits on any ground.
- **Source:** `<symbol id="logo">` in `public/index.html`, used via `<svg class="logo"><use href="#logo"/></svg>`. 28px in the top bar (white on bank blue), 56px in bank-blue print on the first-run screen.
- **Favicon:** `public/favicon.svg`, the same mark in white on a bank-blue #16324f tile with 7/32 corner radius.
- **First-run page:** single centered column, max 880px. Hero (mark, 36px headline, 17px lead, primary CTA "Start your first year"); "How it works" as three numbered white stub cards (26px bank-blue number pill); "What you can rely on" as four quiet facts on surface-2. No new tokens — the page reuses print/line/shadow/radius. CTA stays the only button; the page informs, it does not sign up.
- **Wordmark:** the mark, a 9px gap, then "Zakat Ledger" in Public Sans 700. No other lockups, no tagline, no religious motifs.

## Do's and Don'ts

### Do:
- **Do** record every payment as a stub with a serial and a Before / Given / After ledger column, so the draw-down is legible without a chart.
- **Do** explain the headline figure with a single sum line of linked terms, with operators in stub grey.
- **Do** mark incomplete data in pencil (#5f6b66) with an explicit label such as "Provisional" or "Above Nisab so far".
- **Do** use the field-border token (#84958d light, #5f746b dark) for input strokes, and keep the paler rules for dividers.
- **Do** set every figure in tabular numerals and right-align money columns.
- **Do** keep motion to short ease-out settles (150–500ms) that show a change in the ledger, and honour reduced motion.
- **Do** give every icon-only control an accessible name, including the collapsed mobile top-bar links.

### Don't:
- **Don't** use brick red for anything except real errors and destructive actions.
- **Don't** add KPI tiles, a sidebar of data types, or extra summary cards. The display figure, sum line and meter are the whole summary.
- **Don't** add textures, patterns, gradients, ornament or any hue beyond the blue print, the status washes and the brick.
- **Don't** give panels or tables a shadow; only stubs (and floating toasts and dialogs) lift.
- **Don't** dim action icons until hover; row and stub actions show at full strength.
- **Don't** use a dashed edge on finished data. Dashes mean perforated, blank or not yet entered.
- **Don't** introduce a second typeface or a display face. Public Sans weight steps carry the hierarchy.
