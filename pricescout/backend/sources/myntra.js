const { buildMockListing } = require("./_utils");

/**
 * Myntra adapter (fashion-focused, part of the Flipkart group).
 *
 * TO GO LIVE:
 * No public self-serve API. A real integration requires a formal
 * partnership/data-feed agreement with Myntra. Scraping violates ToS.
 */
async function search(query, location) {
  return [
    buildMockListing({
      query,
      source: "myntra",
      sourceLabel: "Myntra",
      color: "#FF3F6C",
      basePriceRange: [349, 8000],
      ratingRange: [3.6, 4.5],
      reviewRange: [15, 12000],
      deliveryDaysRange: [2, 6],
      location,
      productUrlBase: "https://www.myntra.com/",
    }),
  ];
}

module.exports = { search };
