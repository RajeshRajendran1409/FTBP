/**
 * Shared helpers used by every source adapter.
 *
 * IMPORTANT: seededRandom() exists ONLY so the demo returns believable,
 * stable-looking numbers for a given query without calling any real
 * network service. Delete it once you wire up a real data source and
 * a real API/scraper is providing genuine numbers.
 */

// Deterministic pseudo-random number generator seeded from a string,
// so the same query + source always returns the same "fake" result
// during a demo (nice for UI testing) instead of random flicker.
function seededRandom(seedStr) {
  let h = 0;
  for (let i = 0; i < seedStr.length; i++) {
    h = (Math.imul(31, h) + seedStr.charCodeAt(i)) | 0;
  }
  return function next() {
    h = (Math.imul(h ^ (h >>> 15), 2246822519) + 0x6D2B79F5) | 0;
    let t = h ^ (h >>> 15);
    t = Math.imul(t, 1 + (h % 2 ? 1 : -1));
    return ((t >>> 0) % 10000) / 10000;
  };
}

function randRange(rand, min, max) {
  return min + rand() * (max - min);
}

function titleCase(str) {
  return str
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

// Builds one mock product listing for a given source.
// basePrice / priceSpread / ratingRange let each source "feel" different
// (e.g. Meesho tends cheaper, Myntra/Ajio skew fashion-only, etc.)
function buildMockListing({
  query,
  source,
  sourceLabel,
  color,
  basePriceRange,
  ratingRange,
  reviewRange,
  deliveryDaysRange,
  location,
  productUrlBase,
}) {
  const rand = seededRandom(`${source}:${query.toLowerCase()}`);
  const price = Math.round(randRange(rand, basePriceRange[0], basePriceRange[1]));
  const mrp = Math.round(price * randRange(rand, 1.08, 1.45));
  const rating = Number(randRange(rand, ratingRange[0], ratingRange[1]).toFixed(1));
  const reviewCount = Math.round(randRange(rand, reviewRange[0], reviewRange[1]));
  const deliveryDays = Math.round(randRange(rand, deliveryDaysRange[0], deliveryDaysRange[1]));
  const inStock = rand() > 0.08; // ~92% in-stock, matches real-world availability rates
  const discountPct = Math.round(((mrp - price) / mrp) * 100);

  return {
    source,
    sourceLabel,
    color,
    title: `${titleCase(query)} ${["", "(Latest Model)", "- Combo Pack", "- Best Seller", ""][
      Math.floor(rand() * 5)
    ]}`.trim(),
    price,
    mrp,
    discountPct,
    currency: "INR",
    rating,
    reviewCount,
    inStock,
    deliveryDays,
    deliveryEstimate: inStock ? `${deliveryDays} day${deliveryDays > 1 ? "s" : ""}` : "Currently unavailable",
    location: location || "Pan-India",
    sellerName: `${sourceLabel} Assured Seller`,
    url: `${productUrlBase}${encodeURIComponent(query)}`,
    // Placeholder image — swap for real product image once a live source is connected
    image: `https://placehold.co/300x300/png?text=${encodeURIComponent(sourceLabel)}`,
  };
}

module.exports = { seededRandom, randRange, titleCase, buildMockListing };
