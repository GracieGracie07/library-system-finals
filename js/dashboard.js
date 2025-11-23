const LOGGED_IN_KEY = "library_logged_in_user";

const user = JSON.parse(localStorage.getItem(LOGGED_IN_KEY));

if (!user) {
  window.location.href = "login.html";
}

document.getElementById("welcomeText").textContent =
  "Welcome, " + user.fullname + "!";

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem(LOGGED_IN_KEY);
  window.location.href = "home.html";
});
