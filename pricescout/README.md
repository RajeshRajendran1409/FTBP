# PriceScout

A multi-source product price comparison site. You search once, and it checks
Amazon, Flipkart, Meesho, Myntra, Ajio, and Shopsy in parallel, then shows
you price, rating, delivery estimate, and stock status side by side, with
the best deal highlighted.

## How it's built

```
pricescout/
├── backend/
│   ├── server.js          Express API: GET /api/search?q=...&location=...
│   ├── sources/
│   │   ├── index.js       registers every adapter
│   │   ├── _utils.js      shared mock-data generator
│   │   ├── amazon.js
│   │   ├── flipkart.js
│   │   ├── meesho.js
│   │   ├── myntra.js
│   │   ├── ajio.js
│   │   └── shopsy.js
│   └── package.json
└── frontend/
    ├── index.html
    ├── styles.css
    └── app.js
```

The backend queries every adapter **in parallel** (`Promise.allSettled`), so
if one source is slow or fails, the others still return. Results are
merged, sorted by price, and the cheapest in-stock item is surfaced as the
"best deal." There's a 5-minute in-memory cache per query so repeat
searches are instant.

Each adapter has the exact same shape:
```js
async function search(query, location) {
  return [ /* array of listing objects */ ];
}
module.exports = { search };
```
That's the plug point — adding a 7th source later is just a new file plus
one line in `sources/index.js`.

## Running it locally

**Backend:**
```bash
cd backend
npm install
npm start        # runs on http://localhost:4000
```

**Frontend:** just open `frontend/index.html` in a browser (or serve the
folder with any static server, e.g. `npx serve frontend`). It calls the
backend at `http://localhost:4000` — change `API_BASE` at the top of
`app.js` if you deploy the API somewhere else.

## Important: the data is currently mock data

None of the six platforms provide a public, general-purpose "search this
product and give me price + stock" API for third parties. So right now
each adapter generates realistic, stable, per-query mock listings — good
enough to build and demo the whole product experience, but not real
prices.

Your real options when you're ready to go live, roughly from most to
least legitimate:

1. **Official affiliate/partner APIs** — e.g. the Flipkart Affiliate API
   and Amazon's Product Advertising API (PA-API 5.0) give you structured,
   ToS-compliant product data, usually in exchange for using affiliate
   links (which can also monetize the site). Myntra, Ajio, Meesho, and
   Shopsy don't currently offer an equivalent public program, so covering
   them legitimately means reaching out for a data partnership.
2. **Licensed third-party data providers** (e.g. RapidAPI marketplaces
   that specialize in e-commerce price data) — faster to integrate, but
   check their terms and pricing, and confirm the data is sourced
   compliantly.
3. **Scraping** — technically possible for some sites but generally
   against their Terms of Service, unreliable (constantly broken by
   layout/anti-bot changes), and a real legal/IP risk if you monetize the
   product. Not something I built into this scaffold.

Whichever you pick, the adapter interface stays the same — you're only
ever rewriting the inside of one `search()` function per source.

## What's next (easy extension points)

- Add pagination / "load more" once you have real result volumes.
- Add filters (price range, min rating, in-stock only).
- Persist search history or a "track this product" price-alert feature.
- Add a proper database (Postgres/Mongo) instead of the in-memory cache
  once you need multi-instance deployment.
- Add user accounts if you want saved searches/wishlists.

Let me know which of these you want next and I can build it directly on
top of this scaffold.
