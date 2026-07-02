const { buildMockListing } = require("./_utils");

/**
 * Amazon adapter.
 *
 * TO GO LIVE:
 * Amazon's official option is the Product Advertising API (PA-API 5.0),
 * but it requires an active Amazon Associates account with recent
 * qualifying sales, and it's meant for affiliate link generation, not
 * general price-comparison scraping. Direct HTML scraping of amazon.in
 * violates their Terms of Service and is aggressively blocked. If you
 * need real Amazon data, use PA-API 5.0 with your Associate credentials,
 * or a licensed third-party data provider.
 */
async function search(query, location) {
  return [
    buildMockListing({
      query,
      source: "amazon",
      sourceLabel: "Amazon",
      color: "#FF9900",
      basePriceRange: [899, 45000],
      ratingRange: [3.8, 4.6],
      reviewRange: [50, 28000],
      deliveryDaysRange: [1, 4],
      location,
      productUrlBase: "https://www.amazon.in/s?k=",
    }),
  ];
}

module.exports = { search };
