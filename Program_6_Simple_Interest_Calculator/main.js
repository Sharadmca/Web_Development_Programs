import { calculateInterest } from "./interest.js";
import { displayResult } from "./display.js";

const form = document.getElementById("interest-form");
const result = document.getElementById("result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const principal = Number(document.getElementById("principal").value);
  const rate = Number(document.getElementById("rate").value);
  const time = Number(document.getElementById("time").value);

  if ([principal, rate, time].some(value => !Number.isFinite(value) || value < 0)) {
    result.textContent = "Please enter valid non-negative numbers.";
    return;
  }

  const interest = calculateInterest(principal, rate, time);
  displayResult(result, principal, rate, time, interest);
});
