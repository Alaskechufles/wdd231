// Member spotlights for the Home page (needs members.js)

const spotlightsContainer = document.querySelector("#spotlight-cards");
const spotlightCount = 3;

/* Pick random gold and silver members */
async function loadSpotlights() {
  try {
    const members = await getMembers();
    const featured = members.filter((member) => member.membership >= 2);

    const selected = [];
    while (selected.length < spotlightCount && featured.length > 0) {
      const randomIndex = Math.floor(Math.random() * featured.length);
      selected.push(featured.splice(randomIndex, 1)[0]);
    }

    displaySpotlights(selected);
  } catch (error) {
    spotlightsContainer.innerHTML = "<p>Sorry, the member spotlights could not be loaded right now.</p>";
    console.error(error);
  }
}

/* Build one card for each spotlight */
const displaySpotlights = (members) => {
  members.forEach((member) => {
    const card = document.createElement("article");
    card.className = "card spotlight";
    card.innerHTML = `
      <h3>${member.name}</h3>
      <p class="membership level-${member.membership}">${membershipLevels[member.membership]}</p>
      <div class="spotlight-body">
        <img src="images/directory/${member.image}" alt="${member.name} logo" loading="lazy" width="80" height="80">
        <div>
          <p>${member.address}</p>
          <p>${member.phone}</p>
          <a href="${member.website}" target="_blank" rel="noopener">${member.website.replace("https://", "")}</a>
        </div>
      </div>
    `;
    spotlightsContainer.appendChild(card);
  });
};

loadSpotlights();
