# Payday

**Payday** is a responsive, finance-oriented web prototype for separating
everyday operating cashflow from core capital. Its interface demonstrates a
monthly budget sweep, categorized cash reserves, scheduled payment planning,
and account-protection controls.

> **Live demo:** [https://abbasmojizsayed.github.io/paytm-payday/](https://abbasmojizsayed.github.io/paytm-payday/)

## What you can explore

The top navigation switches between four views. The selected view is reflected
in the URL hash, so links such as
[`#planner`](https://abbasmojizsayed.github.io/paytm-payday/#planner) can open a
specific section directly.

### Overview

Introduces the operating-cashflow concept and its monthly liquidity model. It
also presents the daily payment workflow, May-Day protection concept, platform
benefits, AI and merchant flywheel, and a comparison with bank-linked UPI.

### Planner

- Enter a monthly operating budget or adjust it with the range control.
- Adjust the percentages for fixed obligations, daily reserve, and wealth
  protection.
- See each tranche amount update with the budget.
- Check that the selected percentages total 100%.
- Review the sample month-end reserve projection.

The default sweep allocates **55% to fixed obligations, 20% to the daily
reserve, and 25% to wealth protection**. The month-end projection is an
illustrative estimate based on the daily reserve allocation.

### Payments

Shows sample upcoming payments and their combined count and amount. Use **Add
payment** to enter a payment name, amount, date, and tranche; the payment is
added to the on-screen list and totals recalculate.

### Protection

Toggle the May-Day lock, QR limit, and pre-authorisation controls. The protection
status and risk indicator update to reflect how many controls are active.

## Run locally

This is a static site: it does not require a package installation, build step,
or application server. With Python 3 installed, run the following from the
repository root:

```bash
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173) in your browser. You can
also open `index.html` directly.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | App views, navigation, and page content |
| `styles.css` | Visual design, layout, and responsive styles |
| `script.js` | Navigation, planner calculations, payment-list interaction, and protection toggles |
| `.github/workflows/pages.yml` | Deploys the static site to GitHub Pages when changes are pushed to `main` |

## Technology

The app uses plain HTML, CSS, and browser JavaScript. No framework or runtime
dependencies are required. The interface uses Google Fonts when an internet
connection is available and falls back to system sans-serif fonts otherwise.

## Prototype limitations

This repository contains a front-end demonstration, not a financial service.
Planner settings and payments are held only in the current page session and are
not persisted. The sample payment list, reserve projections, AI recommendation,
payment rails, bank and wallet references, and protection toggles are
illustrative. The app does not connect to a bank, schedule or execute real
payments, or provide production-grade financial or security controls.

## Deployment

The site is hosted with GitHub Pages at the live demo URL above. The Pages
workflow runs on pushes to `main`; deployment status is available in the
repository's [Actions runs](https://github.com/abbasmojizsayed/paytm-payday/actions).
