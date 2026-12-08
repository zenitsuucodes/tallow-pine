# Tallow & Pine Accounting

Website for Tallow & Pine, a Toronto bookkeeping and tax practice for freelancers, small businesses and families.

**Live:** https://tallowpine-accounting.vercel.app

## What's on the page

- **Ledger hero.** A sample month that reconciles itself line by line. It has three ledgers (freelancer, small business, household), a ticking "unmatched" balance and a stamp at the end.
- **Services bento.** Seven fixed-fee services, each with its own small animated piece: a bank feed, a T1 form, fanned T2 schedules, a pay stub, an HST quarter wheel, a CRA letter and an incorporation chart.
- **How it works.** Animated beams carry paperwork into the ledger and back out as reports and filed returns.
- **The shoebox (3D).** A scroll-driven React Three Fiber scene. Crumpled receipts fly out of a cardboard box, flatten and stack into category trays, while a counter tallies them.
- **Fees.** Starting prices laid out as ledger lines.
- **Resources.**
  - Live countdown to the next CRA deadline
  - Ontario HST calculator
  - Tax-season checklist, saved in the browser
  - Filterable, searchable library of guides that open in a side drawer
- **Booking.** A four-step free consultation flow (topic, format, calendar slot, details), with a live appointment slip, zod validation and a downloadable .ics file.

## Stack

- Vite, React 19 and TypeScript
- Tailwind CSS v4
- Framer Motion
- React Three Fiber and three.js
- Lenis
- zod

UI patterns such as the number ticker, marquee, animated beam, border beam, bento grid and spotlight card follow the open-source Magic UI and React Bits components (MIT).

```
npm install
npm run dev
```
