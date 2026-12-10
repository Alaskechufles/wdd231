// Accessible modal (native <dialog>) that shows the details of one business

import { businessDetails } from "./templates.mjs";

export function createBusinessModal(dialog) {
  // Close with the X button or by clicking the dark backdrop (Escape works natively)
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-close]")) {
      dialog.close();
    }
  });

  return {
    open(business, isSaved) {
      dialog.innerHTML = businessDetails(business, isSaved);
      dialog.showModal();
    }
  };
}
