// Shared by every page: dark mode with a saved preference.
const themeButton = document.querySelector("#themeToggle");
const body = document.body;

function applyTheme(isDark) {
  if (isDark) {
    body.classList.add("dark");
    themeButton.textContent = "Light mode";
    themeButton.setAttribute("aria-pressed", "true");
  } else {
    body.classList.remove("dark");
    themeButton.textContent = "Dark mode";
    themeButton.setAttribute("aria-pressed", "false");
  }
}

// Read the saved preference when the page loads.
const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme === "dark");

// Toggle the theme and save the new choice.
themeButton.addEventListener("click", function () {
  const isDark = !body.classList.contains("dark");
  applyTheme(isDark);

  if (isDark) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
