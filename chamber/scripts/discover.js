import { places } from "../data/places.mjs";

/* ------------------------------------------------------ */
/* Places of interest cards */
const placesContainer = document.querySelector("#places");

function displayPlaces(placeList) {
  placeList.forEach((place) => {
    const card = document.createElement("section");
    card.classList.add("card", "place");

    const name = document.createElement("h2");
    name.textContent = place.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.setAttribute("src", place.image);
    image.setAttribute("alt", place.name);
    image.setAttribute("width", "300");
    image.setAttribute("height", "200");
    image.setAttribute("loading", "lazy");
    figure.appendChild(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.setAttribute("type", "button");
    button.classList.add("cta");
    button.textContent = "Learn More";
    button.addEventListener("click", () => {
      window.open(place.url, "_blank", "noopener");
    });

    card.append(name, figure, address, description, button);
    placesContainer.appendChild(card);
  });
}

displayPlaces(places);

/* ------------------------------------------------------ */
/* Visit message (localStorage) */
const visitMessage = document.querySelector("#visit-message");
const msToDays = 86400000; // milliseconds in one day
const today = Date.now();
const lastVisit = Number(localStorage.getItem("lastVisit")) || 0;

if (lastVisit === 0) {
  visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
  const days = Math.floor((today - lastVisit) / msToDays);

  if (days < 1) {
    visitMessage.textContent = "Back so soon! Awesome!";
  } else if (days === 1) {
    visitMessage.textContent = "You last visited 1 day ago.";
  } else {
    visitMessage.textContent = `You last visited ${days} days ago.`;
  }
}

localStorage.setItem("lastVisit", today);
