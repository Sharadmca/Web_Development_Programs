const form = document.getElementById("registration-form");
const fields = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  password: document.getElementById("password"),
  confirm: document.getElementById("confirm-password")
};

const showError = (id, message) => {
  document.getElementById(id).textContent = message;
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let valid = true;
  document.getElementById("success").textContent = "";

  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const password = fields.password.value;
  const confirm = fields.confirm.value;

  showError("name-error", "");
  showError("email-error", "");
  showError("password-error", "");
  showError("confirm-error", "");

  if (!name) { showError("name-error", "Please enter your name."); valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("email-error", "Please enter a valid email address."); valid = false;
  }
  if (password.length < 8) {
    showError("password-error", "Password must contain at least 8 characters."); valid = false;
  }
  if (!confirm || password !== confirm) {
    showError("confirm-error", "Passwords must be filled and match."); valid = false;
  }

  if (valid) {
    document.getElementById("success").textContent = "Registration successful!";
    form.reset();
  }
});
