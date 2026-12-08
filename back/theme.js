const button = document.querySelector("#button");

export function changeMode(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("DarkMode", isDark);

  if (button) {
    button.textContent = isDark ? "Light mode ☀️" : "Dark mode 🌙";
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {}
changeMode(savedTheme === "dark" ? "dark" : "light");

if (button) {
  button.addEventListener("click", () => {
    const currentDark = document.body.classList.contains("DarkMode");
    const nextTheme = currentDark ? "light" : "dark";

    changeMode(nextTheme);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (error) {}
  });
}
