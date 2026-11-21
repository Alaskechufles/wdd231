// Scripts for the Directory page (needs members.js)

const membersContainer = document.querySelector("#members");
const gridButton = document.querySelector("#grid");
const listButton = document.querySelector("#list");

/* Load the members and display them */
async function loadDirectory() {
  try {
    const members = await getMembers();
    displayMembers(members);
  } catch (error) {
    membersContainer.innerHTML = "<p>Sorry, the directory could not be loaded right now.</p>";
    console.error(error);
  }
}

/* Build one card for each member */
const displayMembers = (members) => {
  members.forEach((member) => {
    const card = document.createElement("section");
    card.innerHTML = `
      <img src="images/directory/${member.image}" alt="${member.name} logo" loading="lazy" width="80" height="80">
      <h2>${member.name}</h2>
      <p class="membership level-${member.membership}">${membershipLevels[member.membership]}</p>
      <p class="info">${member.info}</p>
      <p>${member.address}</p>
      <p>${member.phone}</p>
      <a href="${member.website}" target="_blank" rel="noopener">${member.website.replace("https://", "")}</a>
    `;
    membersContainer.appendChild(card);
  });
};

/* Grid / List view */
function showView(view) {
  membersContainer.className = view;
  gridButton.classList.toggle("active", view === "grid");
  listButton.classList.toggle("active", view === "list");
}

gridButton.addEventListener("click", () => showView("grid"));
listButton.addEventListener("click", () => showView("list"));

loadDirectory();
