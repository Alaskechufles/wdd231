// HTML templates (template literals) for business cards and the details modal.
// Any field that is null or empty is left out of the page.

/* Inline SVG icons; they take the text color of the button or link they are in */
const icon = (paths) =>
  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;

const icons = {
  heart: icon(`<path d="M12 20 4.7 12.9a4.5 4.5 0 0 1 6.4-6.4l.9.9.9-.9a4.5 4.5 0 0 1 6.4 6.4Z"/>`),
  pin: icon(`<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>`),
  chat: icon(`<path d="M21 12a8 8 0 0 1-11.8 7L4 20.5l1.5-4.6A8 8 0 1 1 21 12Z"/>`),
  phone: icon(`<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>`),
  close: icon(`<path d="M6 6l12 12M18 6 6 18"/>`)
};

const hasValue = (value) => value !== null && value !== undefined && value !== "";

/* Landlines are written with the area code (054 ...); the leading 0 is dropped after +51 */
const localNumber = (phone) => phone.trim().replace(/^0/, "");
const internationalDigits = (phone) => `51${localNumber(phone).replace(/\D/g, "")}`;

const canContact = (business) => hasValue(business.phone) && business.contact?.length > 0;

/* WhatsApp and Call buttons, only for the methods the business accepts */
function contactLinks(business) {
  if (!canContact(business)) return "";

  const number = internationalDigits(business.phone);
  const message = encodeURIComponent(
    `Hello ${business.name}! I found you on EmprendeAQP and I would like more information.`
  );

  return business.contact
    .map((method) => method === "WhatsApp"
      ? `<a class="button" href="https://wa.me/${number}?text=${message}" target="_blank" rel="noopener" aria-label="WhatsApp ${business.name} (opens in a new tab)">${icons.chat} WhatsApp</a>`
      : `<a class="button button--outline" href="tel:+${number}" aria-label="Call ${business.name}">${icons.phone} Call</a>`)
    .join("");
}

/* "@account" values are Instagram accounts; other values are page addresses such as facebook.com/page */
function socialLink(social) {
  const isInstagram = social.startsWith("@");
  const url = isInstagram
    ? `https://www.instagram.com/${social.slice(1)}`
    : `https://${social.replace(/^https?:\/\//, "")}`;
  const label = isInstagram ? `${social} on Instagram` : social;

  return `<a href="${url}" target="_blank" rel="noopener" aria-label="${label} (opens in a new tab)">${label}</a>`;
}

function image(business, lazy) {
  if (!hasValue(business.image)) return "";
  return `<img src="${business.image}" alt="${business.imageAlt ?? ""}" width="400" height="250"${lazy ? ` loading="lazy"` : ""}>`;
}

function cardMeta(business) {
  const district = hasValue(business.district)
    ? `<span class="row">${icons.pin} ${business.district}</span>`
    : "";

  return `
    <p class="row small">
      <span class="tag">${business.category}</span>
      ${district}
    </p>`;
}

/* "Run by ... · Since ..." with only the parts that exist */
function ownerLine(business) {
  const parts = [
    hasValue(business.owner) ? `Run by ${business.owner}` : "",
    hasValue(business.founded) ? `Since ${business.founded}` : ""
  ].filter(Boolean);

  return parts.length ? `<p class="small">${parts.join(" · ")}</p>` : "";
}

/* Term and description pairs for the details list; rows without a value are skipped */
function detailRows(business) {
  const rows = [
    ["Run by", business.owner],
    ["Open since", business.founded],
    ["Products and services", business.products?.length
      ? `<ul>${business.products.map((product) => `<li>${product}</li>`).join("")}</ul>`
      : null],
    ["Hours", business.hours],
    ["Delivery or home service", typeof business.delivery === "boolean"
      ? (business.delivery ? "Available" : "Not available")
      : null],
    ["Contact by", canContact(business)
      ? `${business.contact.join(" or ")} · +51 ${localNumber(business.phone)}`
      : null],
    ["Social media", hasValue(business.social) ? socialLink(business.social) : null]
  ];

  return rows
    .filter(([, value]) => hasValue(value))
    .map(([term, value]) => `<dt>${term}</dt><dd>${value}</dd>`)
    .join("");
}

function saveButton(business, isSaved, classes, label = "") {
  return `<button type="button" class="${classes}" data-favorite="${business.id}" aria-pressed="${isSaved}" aria-label="Save ${business.name}">${icons.heart}${label}</button>`;
}

export function businessCard(business, isSaved) {
  return `
    <article class="card">
      ${image(business, true)}
      <div class="card-body">
        ${cardMeta(business)}
        <h3>${business.name}</h3>
        ${hasValue(business.description) ? `<p>${business.description}</p>` : ""}
        ${ownerLine(business)}
        <div class="row actions">
          <button type="button" class="button button--outline" data-details="${business.id}" aria-label="Details about ${business.name}">Details</button>
          ${contactLinks(business)}
        </div>
      </div>
      ${saveButton(business, isSaved, "button button--outline icon-button")}
    </article>`;
}

export function businessDetails(business, isSaved) {
  return `
    <button type="button" class="button button--outline icon-button" data-close aria-label="Close details">${icons.close}</button>
    ${image(business, false)}
    <div class="card-body">
      ${cardMeta(business)}
      <h2 id="modal-title">${business.name}</h2>
      ${hasValue(business.details) ? `<p>${business.details}</p>` : ""}
      <dl class="details">
        ${detailRows(business)}
      </dl>
      <div class="row actions">
        ${contactLinks(business)}
        ${saveButton(business, isSaved, "button button--outline", " Save")}
      </div>
    </div>`;
}
