const { buildMockListing } = require("./_utils");

/**
 * Flipkart adapter.
 *
 * TO GO LIVE:
 * Flipkart offers an Affiliate API (https://affiliate.flipkart.com/) which
 * gives you legitimate, structured product/price data once you're
 * approved as an affiliate. That's the recommended real integration
 * path instead of scraping flipkart.com directly.
 */
async function search(query, location) {
  return [
    buildMockListing({
      query,
      source: "flipkart",
      sourceLabel: "Flipkart",
      color: "#2874F0",
      basePriceRange: [799, 42000],
      ratingRange: [3.7, 4.5],
      reviewRange: [40, 250],
      deliveryDaysRange: [1, 5],
      location,
      productUrlBase: "https://www.flipkart.com/search?q=",
    }),
  ];
}

module.exports = { search };
