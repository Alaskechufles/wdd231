// Shared layout for every page: hamburger menu and footer dates

export function initLayout() {
  const menuButton = document.querySelector("#menu-button");
  const navigation = document.querySelector("#site-nav");

  const setMenu = (isOpen) => {
    navigation.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", isOpen);
  };

  menuButton.addEventListener("click", () => {
    setMenu(!navigation.classList.contains("open"));
  });

  // Close the small-screen menu with the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
      setMenu(false);
      menuButton.focus();
    }
  });

  const lastModified = new Date(document.lastModified);
  document.querySelector("#current-year").textContent = new Date().getFullYear();
  document.querySelector("#last-modified").textContent =
    `Last updated: ${lastModified.toLocaleDateString("en-US", { dateStyle: "long" })}`;
}
