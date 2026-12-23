const button = document.getElementById("load-user");
const statusText = document.getElementById("status");
const userInfo = document.getElementById("user-info");

button.addEventListener("click", async () => {
  statusText.textContent = "Loading user...";
  userInfo.hidden = true;
  button.disabled = true;

  try {
    const response = await fetch("https://randomuser.me/api/");
    if (!response.ok) throw new Error("The API request failed.");

    const data = await response.json();
    const user = data.results[0];
    const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;

    document.getElementById("picture").src = user.picture.large;
    document.getElementById("picture").alt = `Profile picture of ${fullName}`;
    document.getElementById("user-name").textContent = fullName;
    document.getElementById("user-email").textContent = user.email;
    userInfo.hidden = false;
    statusText.textContent = "User information loaded successfully.";
  } catch (error) {
    statusText.textContent = `Unable to load user: ${error.message} Please check your internet connection and try again.`;
  } finally {
    button.disabled = false;
  }
});
