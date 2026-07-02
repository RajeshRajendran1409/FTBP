const { buildMockListing } = require("./_utils");

/**
 * Shopsy adapter (Flipkart's value/budget marketplace).
 *
 * TO GO LIVE:
 * Shopsy sits under the Flipkart group, so the Flipkart Affiliate API
 * is the most likely legitimate path once/if Shopsy inventory is
 * exposed through it. Confirm current coverage before relying on it.
 */
async function search(query, location) {
  return [
    buildMockListing({
      query,
      source: "shopsy",
      sourceLabel: "Shopsy",
      color: "#FF6161",
      basePriceRange: [99, 2800],
      ratingRange: [3.3, 4.2],
      reviewRange: [5, 4000],
      deliveryDaysRange: [4, 10],
      location,
      productUrlBase: "https://www.shopsy.in/search?q=",
    }),
  ];
}

module.exports = { search };
