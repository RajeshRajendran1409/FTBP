const express = require("express");
const cors = require("cors");
const sources = require("./sources");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Simple in-memory cache so repeat searches (e.g. re-render, tab switch)
// don't refire every adapter. Fine for a prototype; swap for Redis later.
const CACHE_TTL_MS = 5 * 60 * 1000;
const cache = new Map();

function getCacheKey(query, location) {
  return `${query.toLowerCase().trim()}::${(location || "").toLowerCase().trim()}`;
}

app.get("/api/sources", (req, res) => {
  res.json({
    sources: Object.keys(sources).map((key) => ({ id: key })),
  });
});

app.get("/api/search", async (req, res) => {
  const query = (req.query.q || "").toString().trim();
  const location = (req.query.location || "").toString().trim();

  if (!query) {
    return res.status(400).json({ error: "Query parameter 'q' is required." });
  }

  const cacheKey = getCacheKey(query, location);
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return res.json(cached.payload);
  }

  const sourceEntries = Object.entries(sources);

  const results = await Promise.allSettled(
    sourceEntries.map(([, adapter]) => adapter.search(query, location))
  );

  const listings = [];
  const errors = [];

  results.forEach((result, i) => {
    const [sourceId] = sourceEntries[i];
    if (result.status === "fulfilled") {
      listings.push(...result.value);
    } else {
      errors.push({ source: sourceId, message: result.reason?.message || "Unknown error" });
    }
  });

  listings.sort((a, b) => a.price - b.price);

  const inStockListings = listings.filter((l) => l.inStock);
  const bestDeal = inStockListings.length ? inStockListings[0] : null;

  const payload = {
    query,
    location: location || "Pan-India",
    resultCount: listings.length,
    bestDeal,
    listings,
    errors,
    fetchedAt: new Date().toISOString(),
  };

  cache.set(cacheKey, { payload, timestamp: Date.now() });
  res.json(payload);
});

app.get("/health", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`PriceScout backend running on http://localhost:${PORT}`);
});
