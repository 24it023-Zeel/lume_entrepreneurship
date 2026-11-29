# Lume — Look, scent, shine.

Lume is a responsive React storefront prototype for a fictional beauty, fragrance, and fashion brand. It helps visitors explore products and discover suggestions based on personal preferences and budget.

> **Prototype notice:** Product names and brands are fictional. The app has no backend, real payment processing, or order fulfilment. Cart, wishlist, demo order, and profile-related data stay in the browser. The optional photo step is not uploaded or stored.

## Features

- Browse beauty, fragrance, and fashion products with product imagery.
- Get preference-based recommendations for foundation, lipstick, perfume, and fashion.
- Filter suggestions by budget before ranking them.
- Try demo shopping flows, including cart, wishlist, and checkout interactions.
- Use the responsive interface on desktop and mobile screens.

## Tech stack

- React
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- Lucide icons
- Vitest

## Getting started

### Requirements

- Node.js and npm

### Install and run

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm test` | Run the Vitest test suite once. |

## Recommendation approach

Recommendations are scored using product-specific preference weights:

- **Foundation:** depth similarity (45%), undertone (30%), finish (10%), skin type (10%), and coverage (5%).
- **Lipstick:** undertone (40%), depth (25%), style (25%), and finish (10%).
- **Perfume:** occasion (35%), scent family (35%), season/time (20%), and strength (10%).
- **Fashion:** occasion (60%), style (25%), and colour (15%).

Budget filtering happens before results are ranked. Scores are preference indicators, not guarantees or exact matches.

## Project structure

```text
public/
  images/                 Product images grouped by category
src/
  components/             Shared interface components
  data/catalog.js         Fictional product catalog
  lib/matching.js         Recommendation scoring and filtering
  lib/matching.test.js    Recommendation tests
  pages/                  Page components
  App.jsx                 Routes and application composition
  index.css               Global styles
```

The catalog contains 102 fictional product records: 24 foundations, 18 lipsticks, 24 perfumes, and 36 fashion items.

## Deployment

Build the project with `npm run build` and deploy the generated `dist/` directory. For Vercel, import the repository, use `npm run build` as the build command, and set `dist` as the output directory.

## Privacy and demo limitations

- Browser demo state is stored locally; clearing the browser's site data removes it.
- The optional photo step is not transmitted or stored. Lighting can affect displayed colours.
- Admin functionality is an unsecured demonstration and must not be used with real data.
- Checkout is for demonstration only and does not request card information.
