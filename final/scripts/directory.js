// Directory (home page): search, filters, sorting, pagination, saved businesses and details modal

import { initLayout } from "./layout.js";
import { getDirectory } from "./data.js";
import { businessCard } from "./templates.js";
import { createBusinessModal } from "./modal.js";
import { getFavorites, toggleFavorite, getSortPreference, saveSortPreference } from "./storage.js";

initLayout();

const PAGE_SIZE = 6;

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const categorySelect = document.querySelector("#category-select");
const districtSelect = document.querySelector("#district-select");
const quickFilters = document.querySelector("#quick-filters");
const resultsTitle = document.querySelector("#results-title");
const resultsStatus = document.querySelector("#results-status");
const sortSelect = document.querySelector("#sort-select");
const filtersToggle = document.querySelector("#filters-toggle");
const filtersPanel = document.querySelector("#filters");
const contactFilters = filtersPanel.querySelectorAll('input[name="contact"]');
const deliveryFilter = document.querySelector("#delivery-filter");
const savedFilter = document.querySelector("#saved-filter");
const savedCount = document.querySelector("#saved-count");
const cardsContainer = document.querySelector("#cards");
const pagination = document.querySelector("#pagination");
const modalElement = document.querySelector("#business-modal");
const modal = createBusinessModal(modalElement);

const sorters = {
  "name-asc": (a, b) => a.name.localeCompare(b.name, "es"),
  "name-desc": (a, b) => b.name.localeCompare(a.name, "es"),
  newest: (a, b) => b.founded - a.founded || a.name.localeCompare(b.name, "es"),
  oldest: (a, b) => a.founded - b.founded || a.name.localeCompare(b.name, "es")
};

const defaultFilters = () => ({
  query: "",
  category: "all",
  district: "all",
  contact: [],
  delivery: false,
  savedOnly: false
});

const state = { ...defaultFilters(), sort: "name-asc", page: 1 };
let businesses = [];
let renderWhenModalCloses = false;

/* Search ignores upper case and accents, so "jose" also finds "José" */
const normalize = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function getResults() {
  const query = normalize(state.query.trim());
  const favorites = getFavorites();

  return businesses
    .filter((business) => !query || business.searchText.includes(query))
    .filter((business) => state.category === "all" || business.category === state.category)
    .filter((business) => state.district === "all" || business.district === state.district)
    .filter((business) => state.contact.length === 0
      || state.contact.some((method) => business.contact?.includes(method)))
    .filter((business) => !state.delivery || business.delivery)
    .filter((business) => !state.savedOnly || favorites.includes(business.id))
    .sort(sorters[state.sort]);
}

/* ------------------------------------------------------ */
/* Rendering */
function render() {
  const results = getResults();
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  state.page = Math.min(state.page, totalPages);

  const start = (state.page - 1) * PAGE_SIZE;
  const pageItems = results.slice(start, start + PAGE_SIZE);
  const favorites = getFavorites();

  if (results.length === 0) {
    resultsStatus.textContent = "No businesses found.";
    cardsContainer.innerHTML = `
      <div class="panel message">
        <p>No businesses match your search. Try another word or clear the filters.</p>
        <button type="button" class="button button--outline" data-clear>Clear all filters</button>
      </div>`;
  } else {
    const noun = results.length === 1 ? "business" : "businesses";
    resultsStatus.textContent = `Showing ${start + 1}–${start + pageItems.length} of ${results.length} ${noun}`;
    cardsContainer.innerHTML = pageItems
      .map((business) => businessCard(business, favorites.includes(business.id)))
      .join("");
  }

  renderPagination(totalPages);
  quickFilters.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.category === state.category);
  });
  savedCount.textContent = `(${favorites.length})`;
}

function renderPagination(totalPages) {
  pagination.hidden = totalPages === 1;
  if (totalPages === 1) {
    pagination.innerHTML = "";
    return;
  }

  // The current page is a filled button; the other pages are outlined
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  pagination.innerHTML = `
    <button type="button" class="button button--outline" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>
      <span aria-hidden="true">‹</span> Prev
    </button>
    ${pages.map((page) => page === state.page
      ? `<button type="button" class="button page-number" data-page="${page}" aria-current="page" aria-label="Page ${page}">${page}</button>`
      : `<button type="button" class="button button--outline page-number" data-page="${page}" aria-label="Page ${page}">${page}</button>`).join("")}
    <span class="page-status">Page ${state.page} of ${totalPages}</span>
    <button type="button" class="button button--outline" data-page="${state.page + 1}" ${state.page === totalPages ? "disabled" : ""}>
      Next <span aria-hidden="true">›</span>
    </button>`;
}

/* Puts the form controls in line with the current state */
function syncControls() {
  searchInput.value = state.query;
  categorySelect.value = state.category;
  districtSelect.value = state.district;
  sortSelect.value = state.sort;
  contactFilters.forEach((box) => {
    box.checked = state.contact.includes(box.value);
  });
  deliveryFilter.checked = state.delivery;
  savedFilter.checked = state.savedOnly;
}

/* Moves keyboard and screen reader focus to the top of the results */
function focusResults() {
  resultsTitle.scrollIntoView({ block: "start" });
  resultsTitle.focus({ preventScroll: true });
}

function applyFilters(changes) {
  Object.assign(state, changes, { page: 1 });
  render();
}

function clearFilters() {
  Object.assign(state, defaultFilters(), { page: 1 });
  syncControls();
  render();
  focusResults();
}

function handleFavorite(id) {
  const isSaved = toggleFavorite(id);
  document.querySelectorAll(`[data-favorite="${id}"]`).forEach((button) => {
    button.setAttribute("aria-pressed", isSaved);
  });
  savedCount.textContent = `(${getFavorites().length})`;

  // With "Saved businesses only" checked, the list itself has to change
  if (state.savedOnly) {
    if (modalElement.open) {
      renderWhenModalCloses = true;
    } else {
      render();
      focusResults();
    }
  }
}

function openDetails(id) {
  const business = businesses.find((item) => item.id === id);
  if (business) {
    modal.open(business, getFavorites().includes(id));
  }
}

/* ------------------------------------------------------ */
/* Events */
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters({ query: searchInput.value });
  focusResults();
});

searchInput.addEventListener("input", () => applyFilters({ query: searchInput.value }));
categorySelect.addEventListener("change", () => applyFilters({ category: categorySelect.value }));
districtSelect.addEventListener("change", () => applyFilters({ district: districtSelect.value }));

quickFilters.addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  const category = state.category === chip.dataset.category ? "all" : chip.dataset.category;
  categorySelect.value = category;
  applyFilters({ category });
});

sortSelect.addEventListener("change", () => {
  saveSortPreference(sortSelect.value);
  applyFilters({ sort: sortSelect.value });
});

filtersToggle.addEventListener("click", () => {
  const isOpen = filtersPanel.classList.toggle("open");
  filtersToggle.setAttribute("aria-expanded", isOpen);
});

filtersPanel.addEventListener("change", () => {
  applyFilters({
    contact: [...contactFilters].filter((box) => box.checked).map((box) => box.value),
    delivery: deliveryFilter.checked,
    savedOnly: savedFilter.checked
  });
});

pagination.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button || button.disabled) return;
  state.page = Number(button.dataset.page);
  render();
  focusResults();
});

// One listener for buttons that are created dynamically (cards, modal, empty message)
document.addEventListener("click", (event) => {
  const clearButton = event.target.closest("[data-clear]");
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");

  if (clearButton) clearFilters();
  if (favoriteButton) handleFavorite(Number(favoriteButton.dataset.favorite));
  if (detailsButton) openDetails(Number(detailsButton.dataset.details));
});

modalElement.addEventListener("close", () => {
  if (renderWhenModalCloses) {
    renderWhenModalCloses = false;
    render();
    focusResults();
  }
});

/* ------------------------------------------------------ */
/* Start */
async function init() {
  const data = await getDirectory();

  if (!data) {
    resultsStatus.textContent = "The directory could not be loaded.";
    cardsContainer.innerHTML = `
      <div class="panel message">
        <p>Sorry, we could not load the businesses right now. Please check your connection and refresh the page.</p>
      </div>`;
    return;
  }

  businesses = data.businesses.map((business) => ({
    ...business,
    searchText: normalize([
      business.name,
      business.category,
      business.district,
      business.owner,
      business.description,
      ...(business.products ?? [])
    ].join(" "))
  }));

  categorySelect.insertAdjacentHTML("beforeend", data.categories
    .map((category) => `<option value="${category.name}">${category.name}</option>`)
    .join(""));
  districtSelect.insertAdjacentHTML("beforeend", data.districts
    .map((district) => `<option value="${district.name}">${district.name}</option>`)
    .join(""));
  quickFilters.innerHTML = data.categories
    .map((category) => `<button type="button" class="button button--outline chip" data-category="${category.name}" aria-pressed="false">${category.name}</button>`)
    .join("");

  // Filters that come in the link, e.g. index.html?category=Food from the Categories page
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const district = params.get("district");
  if (data.categories.some((item) => item.name === category)) state.category = category;
  if (data.districts.some((item) => item.name === district)) state.district = district;
  state.query = params.get("q") ?? "";

  const savedSort = getSortPreference();
  if (savedSort in sorters) state.sort = savedSort;

  syncControls();
  render();
}

init();
