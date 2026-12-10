// Confirmation page (form action): shows the data sent from the Add Your Business form

import { initLayout } from "./layout.mjs";

initLayout();

const params = new URLSearchParams(window.location.search);
const greeting = document.querySelector("#greeting");
const summary = document.querySelector("#summary");

function formatDate(isoText) {
  const date = new Date(isoText);
  return isoText && !Number.isNaN(date.getTime())
    ? date.toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" })
    : "";
}

/* "987654321", "987 654 321" or "+51 987654321" → "+51 987 654 321" */
function formatPhone(phoneText) {
  const digits = (phoneText ?? "").replace(/\D/g, "").replace(/^51(?=9\d{8}$)/, "");
  return digits.length === 9
    ? `+51 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
    : phoneText;
}

const businessName = params.get("business-name");

if (!businessName) {
  greeting.textContent = "We could not find a submission. Please fill out the form to add your business.";
  summary.closest("section").hidden = true;
} else {
  const firstName = (params.get("full-name") ?? "").trim().split(" ")[0];
  greeting.textContent = `Thank you${firstName ? `, ${firstName}` : ""}! We received the information for ${businessName}.`;

  const fields = [
    { label: "Name", value: params.get("full-name") },
    { label: "Email", value: params.get("email") },
    { label: "Mobile number", value: formatPhone(params.get("phone")) },
    { label: "Business name", value: businessName },
    { label: "Category", value: params.get("category") },
    { label: "District", value: params.get("district") },
    { label: "Description", value: params.get("description") },
    { label: "Products or services", value: params.get("products") },
    { label: "Instagram or TikTok", value: params.get("social") },
    { label: "Contact by", value: params.getAll("contact").join(" and ") },
    { label: "Delivery or home service", value: params.has("delivery") ? "Yes" : "No" },
    { label: "Submitted on", value: formatDate(params.get("timestamp")) }
  ];

  // textContent (not innerHTML) so the values from the URL are always shown as plain text
  fields.forEach(({ label, value }) => {
    const term = document.createElement("dt");
    term.textContent = label;
    const detail = document.createElement("dd");
    detail.textContent = value || "Not provided";
    summary.append(term, detail);
  });
}
