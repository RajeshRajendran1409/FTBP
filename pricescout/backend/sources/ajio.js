const { buildMockListing } = require("./_utils");

/**
 * Ajio adapter (Reliance's fashion platform).
 *
 * TO GO LIVE:
 * No public self-serve API. Would require a data partnership with
 * Reliance Retail / Ajio. Scraping violates their ToS.
 */
async function search(query, location) {
  return [
    buildMockListing({
      query,
      source: "ajio",
      sourceLabel: "Ajio",
      color: "#D4AF37",
      basePriceRange: [299, 7500],
      ratingRange: [3.5, 4.4],
      reviewRange: [10, 9000],
      deliveryDaysRange: [3, 7],
      location,
      productUrlBase: "https://www.ajio.com/search/?text=",
    }),
  ];
}

module.exports = { search };
