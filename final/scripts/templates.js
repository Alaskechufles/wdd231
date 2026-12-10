// HTML templates (template literals) for business cards and the details modal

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

/* WhatsApp and Call buttons, only for the methods the business accepts */
function contactLinks(business) {
  const number = `51${business.phone.replace(/\D/g, "")}`;
  const message = encodeURIComponent(
    `Hello ${business.name}! I found you on EmprendeAQP and I would like more information.`
  );

  return business.contact
    .map((method) => method === "WhatsApp"
      ? `<a class="button" href="https://wa.me/${number}?text=${message}" target="_blank" rel="noopener" aria-label="WhatsApp ${business.name} (opens in a new tab)">${icons.chat} WhatsApp</a>`
      : `<a class="button button--outline" href="tel:+${number}" aria-label="Call ${business.name}">${icons.phone} Call</a>`)
    .join("");
}

function cardMeta(business) {
  return `
    <p class="row small">
      <span class="tag">${business.category}</span>
      <span class="row">${icons.pin} ${business.district}</span>
    </p>`;
}

function saveButton(business, isSaved, classes, label = "") {
  return `<button type="button" class="${classes}" data-favorite="${business.id}" aria-pressed="${isSaved}" aria-label="Save ${business.name}">${icons.heart}${label}</button>`;
}

export function businessCard(business, isSaved) {
  return `
    <article class="card">
      <img src="${business.image}" alt="${business.imageAlt}" width="400" height="250" loading="lazy">
      <div class="card-body">
        ${cardMeta(business)}
        <h3>${business.name}</h3>
        <p>${business.description}</p>
        <p class="small">Run by ${business.owner} · Since ${business.founded}</p>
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
    <img src="${business.image}" alt="${business.imageAlt}" width="400" height="250">
    <div class="card-body">
      ${cardMeta(business)}
      <h2 id="modal-title">${business.name}</h2>
      <p>${business.details}</p>
      <dl class="details">
        <dt>Run by</dt>
        <dd>${business.owner}</dd>
        <dt>Open since</dt>
        <dd>${business.founded}</dd>
        <dt>Products and services</dt>
        <dd><ul>${business.products.map((product) => `<li>${product}</li>`).join("")}</ul></dd>
        <dt>Hours</dt>
        <dd>${business.hours}</dd>
        <dt>Delivery or home service</dt>
        <dd>${business.delivery ? "Available" : "Not available"}</dd>
        <dt>Contact by</dt>
        <dd>${business.contact.join(" or ")} · +51 ${business.phone}</dd>
        <dt>Social media</dt>
        <dd>${business.social}</dd>
      </dl>
      <div class="row actions">
        ${contactLinks(business)}
        ${saveButton(business, isSaved, "button button--outline", " Save")}
      </div>
    </div>`;
}
