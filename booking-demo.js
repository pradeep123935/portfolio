const demo = document.querySelector("#booking-demo");
const count = demo.querySelector("#seat-count");
const result = demo.querySelector("#race-result");
const retry = demo.querySelector('[data-action="retry"]');
const cancel = demo.querySelector('[data-action="cancel"]');
const race = demo.querySelector('[data-action="race"]');
let winner = "A";

race.addEventListener("click", () => {
  winner = Math.random() < 0.5 ? "A" : "B";
  const other = winner === "A" ? "B" : "A";
  count.textContent = "0";
  result.textContent = "Request " + winner + " acquired the lock and booked the seat. Request " + other + " received 409 Conflict.";
  race.textContent = "Race again";
  retry.disabled = false;
  cancel.disabled = false;
});

retry.addEventListener("click", () => {
  result.textContent = "Request " + winner + " reused its key and received the original booking. Available seats stay at zero.";
});

cancel.addEventListener("click", () => {
  count.textContent = "1";
  result.textContent = "Booking " + winner + " was cancelled. One seat is available again.";
  retry.disabled = true;
  cancel.disabled = true;
  race.focus();
});

demo.hidden = false;
