// Add Your Business page: form helpers

import { initLayout } from "./layout.mjs";

initLayout();

const form = document.querySelector("#business-form");
const description = document.querySelector("#description");
const descriptionCount = document.querySelector("#description-count");
const contactBoxes = form.querySelectorAll('input[name="contact"]');

/* Date and time when the form was opened, sent with the other fields */
document.querySelector("#timestamp").value = new Date().toISOString();

/* Live character counter for the description */
function updateCount() {
  descriptionCount.textContent = `${description.value.length} / ${description.maxLength} characters`;
}

description.addEventListener("input", updateCount);
updateCount();

/* At least one contact method (WhatsApp or Call) is required */
function checkContactMethods() {
  const hasMethod = [...contactBoxes].some((box) => box.checked);
  contactBoxes[0].setCustomValidity(hasMethod ? "" : "Choose at least one way for customers to contact you.");
}

contactBoxes.forEach((box) => box.addEventListener("change", checkContactMethods));
checkContactMethods();
