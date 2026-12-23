// Module 2: display logic
export const displayResult = (element, principal, rate, time, interest) => {
  element.textContent = `Simple Interest = ₹${interest.toFixed(2)} (P = ₹${principal}, R = ${rate}%, T = ${time} years)`;
};
