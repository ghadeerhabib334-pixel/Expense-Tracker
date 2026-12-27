# Expense Tracker

**A mobile-first web app for tracking spending against daily and monthly limits.** Whatever you don't spend today is added to tomorrow's limit.

### [▶ Open the app](https://expense-tracker-five-khaki.vercel.app)

<p>
  <img src="docs/images/dashboard.jpg" alt="Dashboard with wallet and limits" width="24%">
  <img src="docs/images/chart.jpg" alt="Spending by category" width="24%">
  <img src="docs/images/sources.jpg" alt="Money sources" width="24%">
  <img src="docs/images/dashboard-dark.jpg" alt="Dark theme" width="24%">
</p>

*Screenshots use sample data.*

## Purpose

A monthly budget is hard to act on at the till. This app answers a simpler question: **how much can I still spend today?**

## Features

- **Daily limit with carryover** and a separate monthly limit
- **Wallet balance** that updates with every expense and transfer
- **Money sources** in RON or EUR, with transfers to the wallet
- **Custom categories** with colours and a spending chart
- **Daily and monthly reports**
- **Light and dark themes**, following the system setting at first

## How it works

```mermaid
flowchart LR
    P[Pages and forms] --> Z[Zustand stores]
    Z --> P
    Z <--> L[(Browser storage)]
    Z --> C[Budget and carryover calculations]
    C --> R[Dashboard, charts and reports]
```

**Carryover example:** with a limit of 80 RON, spending 50 today leaves 30, so tomorrow's limit is 110 RON.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build
```

## Project structure

```text
src/pages/        Dashboard, Sources, Reports, Settings, Login
src/components/   Forms, lists, budget card, charts, navigation
src/store/        Expense and account state
src/utils/        Budget calculations, dates, storage
src/types/        TypeScript types
```

The original plan is in [plan.md](plan.md).

## Built with

React 18, TypeScript, Vite, Tailwind CSS, Zustand, Recharts, date-fns

## Limits

- **The login is a local demo, not real security.** Accounts and passwords are stored unencrypted in your browser, so don't reuse a real password.
- Data stays in one browser and does not sync.

## License

MIT
