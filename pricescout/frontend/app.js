// Point this at your backend. Change if you deploy the API elsewhere.
const API_BASE = "http://localhost:4000";

const form = document.getElementById("search-form");
const queryInput = document.getElementById("query");
const locationInput = document.getElementById("location");
const searchBtn = document.getElementById("search-btn");
const statusArea = document.getElementById("status-area");
const resultsArea = document.getElementById("results-area");
const bestDealEl = document.getElementById("best-deal");
const spectrumEl = document.getElementById("spectrum");
const listingsGrid = document.getElementById("listings-grid");

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = queryInput.value.trim();
  const location = locationInput.value.trim();
  if (!query) return;
  await runSearch(query, location);
});

async function runSearch(query, location) {
  setLoading(true);
  resultsArea.hidden = true;
  statusArea.innerHTML = `<div class="status-msg loading">Scouting Amazon, Flipkart, Meesho, Myntra, Ajio and Shopsy for “${escapeHtml(query)}”…</div>`;

  try {
    const url = new URL(`${API_BASE}/api/search`);
    url.searchParams.set("q", query);
    if (location) url.searchParams.set("location", location);

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Server responded with ${res.status}`);
    const data = await res.json();

    statusArea.innerHTML = "";
    renderResults(data);
    resultsArea.hidden = false;
  } catch (err) {
    statusArea.innerHTML = `<div class="status-msg error">Couldn't fetch results: ${escapeHtml(err.message)}. Make sure the backend is running on ${API_BASE}.</div>`;
  } finally {
    setLoading(false);
  }
}

function setLoading(isLoading) {
  searchBtn.disabled = isLoading;
  searchBtn.textContent = isLoading ? "Scouting…" : "Scout prices";
}

function renderResults(data) {
  renderBestDeal(data.bestDeal, data.query);
  renderSpectrum(data.listings);
  renderListingsGrid(data.listings, data.bestDeal);
}

function renderBestDeal(best, query) {
  if (!best) {
    bestDealEl.innerHTML = `<p>No in-stock listings found for “${escapeHtml(query)}” right now.</p>`;
    return;
  }
  bestDealEl.innerHTML = `
    <div>
      <span class="best-deal-label">Best price found</span>
      <p class="best-deal-title">${escapeHtml(best.title)}</p>
      <div class="best-deal-price">${inr.format(best.price)}</div>
      <div class="best-deal-meta">${best.sourceLabel} · ${best.discountPct}% off MRP · delivers in ${escapeHtml(best.deliveryEstimate)} to ${escapeHtml(best.location)} · ★ ${best.rating} (${best.reviewCount.toLocaleString("en-IN")} reviews)</div>
    </div>
    <a class="best-deal-cta" href="${best.url}" target="_blank" rel="noopener">View on ${best.sourceLabel} →</a>
  `;
}

function renderSpectrum(listings) {
  if (!listings.length) {
    spectrumEl.innerHTML = "";
    return;
  }
  const prices = listings.map((l) => l.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const span = max - min || 1;

  const dotsHtml = listings
    .map((l) => {
      const pct = ((l.price - min) / span) * 100;
      const isBest = l.price === min;
      return `
        <div class="spectrum-tag ${isBest ? "best" : ""}" style="left:${pct}%">${l.sourceLabel}</div>
        <div class="spectrum-dot ${isBest ? "best" : ""}" style="left:${pct}%; background:${l.color}" title="${l.sourceLabel}: ${inr.format(l.price)}"></div>
      `;
    })
    .join("");

  spectrumEl.innerHTML = `
    <div class="spectrum-track">${dotsHtml}</div>
    <div class="spectrum-labels">
      <span>${inr.format(min)} · lowest</span>
      <span>${inr.format(max)} · highest</span>
    </div>
  `;
}

function renderListingsGrid(listings, best) {
  if (!listings.length) {
    listingsGrid.innerHTML = "<p>No listings found.</p>";
    return;
  }
  listingsGrid.innerHTML = listings
    .map((l) => {
      const isBest = best && l.source === best.source && l.price === best.price;
      return `
        <div class="listing-card ${isBest ? "is-best" : ""}" style="--source-color:${l.color}">
          <div class="listing-source">
            <span class="listing-source-name">${l.sourceLabel}</span>
            ${isBest ? '<span class="listing-best-badge">Best deal</span>' : ""}
          </div>
          <p class="listing-title">${escapeHtml(l.title)}</p>
          <div class="listing-price-row">
            <span class="listing-price">${inr.format(l.price)}</span>
            <span class="listing-mrp">${inr.format(l.mrp)}</span>
            <span class="listing-discount">${l.discountPct}% off</span>
          </div>
          <div class="listing-meta-row">
            <span class="listing-rating">★ ${l.rating} · ${l.reviewCount.toLocaleString("en-IN")}</span>
            <span class="listing-stock ${l.inStock ? "in" : "out"}">${l.inStock ? "In stock" : "Out of stock"}</span>
          </div>
          <div class="listing-meta-row">
            <span>Delivers in ${escapeHtml(l.deliveryEstimate)}</span>
            <span>${escapeHtml(l.location)}</span>
          </div>
          <a class="listing-cta" href="${l.url}" target="_blank" rel="noopener">View on ${l.sourceLabel}</a>
        </div>
      `;
    })
    .join("");
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}
