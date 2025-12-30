# Sales Summary Dashboard (Coding Test)

A Vite + React (TypeScript) dashboard that fetches sales data from a public API and displays summary metrics (Gross / Discount / Tax / Net) with conditional summary blocks based on Country + City filters, plus an optional bonus table grouped by customer.

## Public API Used

**GET** `https://json-server-production-4a3f.up.railway.app/sales`

Configured in:

- `src/constants/environment.ts` (base url + `/sales` path)

## Scripts / Commands

### Install

```bash
npm install
```

### Run (Development)

```bash
npm run dev
```

### Build (Production)

```bash
npm run build
```

### Preview Build (Optional)

```bash
npm run preview
```
