[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/androyesfernandez/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/androyesfernandez/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# HomeLedger — Household Budget

A working household budget site that runs offline in a web browser, on a
desktop and on a phone, from its own static files. An entry for the
[make.fun bounty “Make the best household budget site”](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## What it does

HomeLedger is the Rivera household's budget planner, with real figures in
place from day one:

- **Dashboard** — income, spending, money left and savings rate for the
  month; a spending-by-category donut, budget progress bars, a six-month
  income-vs-spending chart, savings goals at a glance and recent
  transactions.
- **Transactions** — every entry for the month, with search, type and
  category filters. Add, edit or delete any transaction; totals update
  live and the month follows the entry's date.
- **Budgets** — a monthly limit per category with live progress, money left
  and over-budget flags. Edit any limit in place.
- **Goals** — savings goals with progress bars; add money, edit a goal or
  create a new one.
- **Insights** — five findings computed from the household's own numbers:
  biggest cost, month-on-month change, eating out vs cooking, the
  subscription leak, and the cheapest vs priciest month.

Switch months with the arrows in the header of each page — September and
October 2026 are kept in full, and the six-month chart reaches back to
June. Everything is stored in the browser's localStorage, so the site works
with no network at all; a “Reset sample data” link in the footer restores
the sample household.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `app/index.html` directly in a browser. No build step, no
dependencies, no network requests: `app/` is plain HTML, CSS and ES
modules, and the two charts are drawn on canvas with no library.

## Hand in

`main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` and
writes `/output/dossier.json` with `buildDossier` from the vendored
`vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
