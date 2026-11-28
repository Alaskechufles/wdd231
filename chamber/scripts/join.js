// Scripts for the Join page

/* Timestamp: date and time when the form was loaded */
document.querySelector("#timestamp").value = new Date().toISOString();

/* Membership modals */
const modalButtons = document.querySelectorAll("[data-modal]");
const closeButtons = document.querySelectorAll(".modal-close");

modalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.modal).showModal();
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});
