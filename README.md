# Decide your salary

Live at [decidesalary.vercel.app](https://decidesalary.vercel.app).

A planner for salaried people in India. You describe the job, the city and the life you want, and it works out the CTC that pays for it, then checks a real offer against that number.

## The flow

1. **Work**: job type and city, with a map and ratings of how much of that work each city has.
2. **Family**: age, partner, children, parents, how you live now and what you spend each month.
3. **Lifestyle**: the lifestyle you want, savings, vehicle, home size and neighbourhood.
4. **Children**: school, activities and gifts.
5. **City**: air quality, population, tap water, public health, and private, government and community hospitals.
6. **Salary**: the number to agree on, the number to walk away from, where to open, and a verdict on your offer.

Answers are kept in the visitor's own browser. There is no server and no account.

## Run it

```bash
npm install
npm run dev
```

`npm test` runs the tax, cost and planning tests. `npm run build` writes a static site to `dist/`.

## Deploy it

Any static host works. On Vercel, import the repository; it detects Vite and needs no settings or environment variables.

The link preview picture is `public/share.png`. Its full address is written in `index.html`, so update the `og:` tags if the domain changes.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/cities.ts` | Figures for 18 cities, and the job density ratings |
| `src/data/options.ts` | Price assumptions behind each lifestyle, car, home and gift choice |
| `src/lib/tax.ts` | CTC to take-home, new tax regime, FY 2026-27 |
| `src/lib/costs.ts` | Monthly cost of a life in a city |
| `src/lib/plan.ts` | Floor, target, opening ask and offer verdict |
| `src/steps/` | One screen per step |

## How the number is made

- **Target** is the smallest CTC whose take-home covers the monthly cost plus the saving goal.
- **Walk away below** covers the monthly cost with nothing saved.
- **Open at** adds 3% to 20% to the target. The deeper the local job market, the more it adds. This is a rule of thumb.
- Take-home uses basic pay at 50% of CTC, provident fund on the ₹25,000 ceiling or on full basic, gratuity, professional tax and income tax with rebate, surcharge and marginal relief.

## Sources and limits

| Figure | Source |
| --- | --- |
| Rent, bills, petrol, meals, preschool and international school fees, groceries | Numbeo city pages, December 2026 |
| PM2.5 by district, 2023 | Air Quality Life Index, University of Chicago |
| Tap water | Bureau of Indian Standards test of 21 capitals, 2019. The other cities show "Not tested" |
| Blood pressure, blood sugar, weight | NFHS-5 district fact sheets, 2019-21 |
| Hospitals | OpenStreetMap, December 2026, within 15 km of each centre, sorted by name and tags, then rounded |
| Population | Urban areas in 2023, from Wikipedia. District estimates for Gurugram and Noida |
| Map | Natural Earth, India point of view |

- **Job density is an editorial rating** from known employers and industrial areas. It is not a count of jobs.
- **Community health centres are undercounted**, because OpenStreetMap often tags them as clinics or misses them.
- Lifestyle budgets, car prices, CBSE and state school fees, gifts and purifier costs are estimates.
- Numbeo cities with few contributors, such as Visakhapatnam and Vadodara, are less certain.
- A partner's income is not counted, and the home is always rented.
- **Numbeo's terms** allow free personal use with a link back, which the page footer has. Commercial use needs their [data licence](https://www.numbeo.com/common/terms_of_use.jsp).
