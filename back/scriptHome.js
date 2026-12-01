// We set up 2 modes, light and dark
const button = document.querySelector("#button");

function changeMode() {
  document.body.classList.toggle("darkMode");

  if (document.body.classList.contains("darkMode")) {
    button.textContent = "Thème claire ☀️";
  } else {
    button.textContent = "Thème sombre 🌙";
  }
}
button.addEventListener("click", changeMode);
