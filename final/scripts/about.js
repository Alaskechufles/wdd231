// About page: "EmprendeAQP in numbers", calculated from the directory data

import { initLayout } from "./layout.js";
import { getDirectory } from "./data.js";

initLayout();

const statsList = document.querySelector("#stats");

async function showStats() {
  const data = await getDirectory();

  if (!data) {
    statsList.hidden = true;
    return;
  }

  const { businesses } = data;
  const uniqueCount = (key) => new Set(businesses.map((business) => business[key]).filter(Boolean)).size;

  const stats = [
    { value: businesses.length, label: "local ventures listed" },
    { value: uniqueCount("category"), label: "business categories" },
    { value: uniqueCount("district"), label: "districts of Arequipa" },
    { value: businesses.filter((business) => business.delivery).length, label: "offer delivery or home service" }
  ];

  statsList.innerHTML = stats.map((stat) => `<li class="panel tint"><strong>${stat.value}</strong> ${stat.label}</li>`).join("");
}

showStats();
