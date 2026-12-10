// HTML templates (template literals) for business cards and the details modal

const icons = {
  heart: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20 4.7 12.9a4.5 4.5 0 0 1 6.4-6.4l.9.9.9-.9a4.5 4.5 0 0 1 6.4 6.4Z"/></svg>`,
  pin: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
  chat: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 12a8 8 0 0 1-11.8 7L4 20.5l1.5-4.6A8 8 0 1 1 21 12Z"/></svg>`,
  phone: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>`,
  close: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>`
};

/* WhatsApp and Call buttons, only for the methods the business accepts */
function contactLinks(business) {
  const number = `51${business.phone.replace(/\D/g, "")}`;
  const message = encodeURIComponent(
    `Hello ${business.name}! I found you on EmprendeAQP and I would like more information.`
  );

  return business.contact
    .map((method) => method === "WhatsApp"
      ? `<a class="button" href="https://wa.me/${number}?text=${message}" target="_blank" rel="noopener">${icons.chat} WhatsApp<span class="visually-hidden"> ${business.name} (opens in a new tab)</span></a>`
      : `<a class="button button--outline" href="tel:+${number}">${icons.phone} Call<span class="visually-hidden"> ${business.name}</span></a>`)
    .join("");
}

function cardMeta(business) {
  return `
    <p class="card-meta">
      <span class="tag">${business.category}</span>
      <span class="district">${icons.pin}<span class="visually-hidden">District: </span>${business.district}</span>
    </p>`;
}

export function businessCard(business, isSaved) {
  return `
    <article class="business-card">
      <img src="${business.image}" alt="${business.imageAlt}" width="400" height="250" loading="lazy">
      <div class="card-body">
        ${cardMeta(business)}
        <h3>${business.name}</h3>
        <p>${business.description}</p>
        <p class="owner">Run by ${business.owner} · Since ${business.founded}</p>
        <button type="button" class="link-button" data-details="${business.id}">View details<span class="visually-hidden"> about ${business.name}</span></button>
        <div class="card-actions">${contactLinks(business)}</div>
      </div>
      <button type="button" class="favorite-button" data-favorite="${business.id}" aria-pressed="${isSaved}">
        ${icons.heart}<span class="visually-hidden">Save ${business.name}</span>
      </button>
    </article>`;
}

export function businessDetails(business, isSaved) {
  return `
    <div class="modal-content">
      <button type="button" class="modal-close" data-close>${icons.close}<span class="visually-hidden">Close details</span></button>
      <img src="${business.image}" alt="${business.imageAlt}" width="400" height="250">
      <div class="modal-body">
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
        <div class="modal-actions">
          ${contactLinks(business)}
          <button type="button" class="button button--outline" data-favorite="${business.id}" aria-pressed="${isSaved}">${icons.heart} Save<span class="visually-hidden"> ${business.name}</span></button>
        </div>
      </div>
    </div>`;
}
