// Scripts for the Thank You page:
// shows the required fields that were sent from the Join form (GET method)

const formData = new URLSearchParams(window.location.search);

/* textContent (not innerHTML) so the URL values are always shown as plain text */
function showValue(selector, value) {
  document.querySelector(selector).textContent = value || "Not provided";
}

showValue("#first-name", formData.get("first-name"));
showValue("#last-name", formData.get("last-name"));
showValue("#email", formData.get("email"));
showValue("#phone", formData.get("phone"));
showValue("#organization", formData.get("organization"));

/* The timestamp is saved as ISO text, so we format it to be easy to read */
const timestampValue = formData.get("timestamp");
const timestamp = new Date(timestampValue);
const isValidDate = timestampValue && !isNaN(timestamp);

showValue("#timestamp", isValidDate ? timestamp.toLocaleString("en-US", {
  dateStyle: "long",
  timeStyle: "short"
}) : "");
