# KPI scorecard

[Open the live scorecard](https://cojboi.github.io/kpi-scorecard/) · [Scoring engine](score.js) · [Tests](score.test.mjs)

Which improvement would recover the most points? This client-side planning tool compares operational targets with actual results. It uses fictional departmental metrics and sends no input to a server.

## Try a scenario

1. Start with Hotel operations. The example scores **84.73 / 100**.
2. Reduce room turnaround from 50 minutes to 35. The score rises to **90.73** because that metric recovers six points.
3. Set a baseline and try changing occupancy. Export CSV to keep the current results. Switching templates or refreshing resets your changes.

## Calculation rules

- Higher is better: actual divided by target.
- Lower is better: target divided by actual. Zero actual earns full credit.
- Each ratio is capped at one. Multiply by its weight, then sum without rounding intermediate results.
- Weights must be whole percentages totalling 100. Zero weights exclude a metric from the weighted target count.
- The largest shortfall is the largest difference between available and earned points. Ties follow template order.

A baseline stores the overall score only. Changes to targets or weights affect comparability. CSV exports the current scenario, without the baseline. The model does not estimate the cost or feasibility of an improvement.

## Run locally

Use Node.js 24 for the tests and any static HTTP server for the interface. No build or package install is required.

```sh
git clone https://github.com/cojboi/kpi-scorecard.git
cd kpi-scorecard
node --test score.test.mjs
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080 in your browser. The page uses JavaScript modules, so serve it over HTTP.

[Christian John Onaji](https://cojboi.github.io/)
