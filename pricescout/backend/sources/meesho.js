const { buildMockListing } = require("./_utils");

/**
 * Meesho adapter.
 *
 * TO GO LIVE:
 * Meesho does not currently offer a public product-search API for
 * third parties. A compliant integration would need a formal data
 * partnership with Meesho. Scraping is against their Terms of Service.
 */
async function search(query, location) {
  return [
    buildMockListing({
      query,
      source: "meesho",
      sourceLabel: "Meesho",
      color: "#8B2181",
      basePriceRange: [149, 3500],
      ratingRange: [3.4, 4.3],
      reviewRange: [10, 6000],
      deliveryDaysRange: [3, 9],
      location,
      productUrlBase: "https://www.meesho.com/search?q=",
    }),
  ];
}

module.exports = { search };
