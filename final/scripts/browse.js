// Categories and Districts pages: groups the businesses and shows one card per group

import { initLayout } from "./layout.js";
import { getDirectory } from "./data.js";

initLayout();

const groupsContainer = document.querySelector("#groups");
const summary = document.querySelector("#browse-summary");
const groupBy = groupsContainer.dataset.group; // "category" or "district"

const countLabel = (count) => `${count} ${count === 1 ? "business" : "businesses"}`;

/* { Food: [business, ...], Crafts: [...], ... } */
function groupBusinesses(businesses) {
  return businesses.reduce((groups, business) => {
    const key = business[groupBy];
    groups[key] = [...(groups[key] ?? []), business];
    return groups;
  }, {});
}

function categoryCard(category, list) {
  return `
    <article class="card">
      <img src="${category.image}" alt="${category.imageAlt}" width="400" height="250" loading="lazy">
      <div class="card-body">
        <h2>${category.name}</h2>
        <p class="count">${countLabel(list.length)}</p>
        <p>${category.description}</p>
        <ul>
          ${list.map((business) => `<li>${business.name} <span class="small">· ${business.district}</span></li>`).join("")}
        </ul>
        <div class="row actions">
          <a class="button" href="index.html?category=${encodeURIComponent(category.name)}">See ${category.name} businesses</a>
        </div>
      </div>
    </article>`;
}

function districtCard(district, list) {
  const categories = [...new Set(list.map((business) => business.category))];
  return `
    <article class="card">
      <div class="card-body">
        <h2>${district.name}</h2>
        <p class="count">${countLabel(list.length)}</p>
        <p>${district.description}</p>
        <ul class="row plain" aria-label="Categories in ${district.name}">
          ${categories.map((category) => `<li class="tag small">${category}</li>`).join("")}
        </ul>
        <ul>
          ${list.map((business) => `<li>${business.name}</li>`).join("")}
        </ul>
        <div class="row actions">
          <a class="button" href="index.html?district=${encodeURIComponent(district.name)}">See businesses in ${district.name}</a>
        </div>
      </div>
    </article>`;
}

async function showGroups() {
  const data = await getDirectory();

  if (!data) {
    summary.textContent = "Sorry, the directory could not be loaded right now. Please refresh the page.";
    groupsContainer.innerHTML = "";
    return;
  }

  const groups = groupBusinesses(data.businesses);
  const size = (name) => groups[name]?.length ?? 0;

  // Categories keep their order; districts go from the most to the fewest businesses
  const items = groupBy === "category"
    ? data.categories
    : [...data.districts].sort((a, b) => size(b.name) - size(a.name) || a.name.localeCompare(b.name, "es"));
  const visibleItems = items.filter((item) => size(item.name) > 0);
  const card = groupBy === "category" ? categoryCard : districtCard;

  groupsContainer.innerHTML = visibleItems.map((item) => card(item, groups[item.name])).join("");
  summary.textContent = `${countLabel(data.businesses.length)} in ${visibleItems.length} ${groupBy === "category" ? "categories" : "districts"}`;
}

showGroups();
