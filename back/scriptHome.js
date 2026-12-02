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

//Importation des films
import { searchMovies } from "./api.js";
const keywords = ["avengers", "spiderman", "black panther", "joker"];
const container = document.getElementById("movies");
const seen = new Set();

function createCard(movie) {
  const link = document.createElement("a");
  link.href = `movie.html?id=${movie.imdbID}`;
  link.classList.add("card-link");

  const img = document.createElement("img");
  img.src = movie.Poster !== "N/A" ? movie.Poster : "../source/no_poster.jpg";
  img.alt = movie.Title;

  const title = document.createElement("h3");
  title.textContent = `${movie.Title} (${movie.Year})`;

  link.appendChild(img);
  link.appendChild(title);
  return link;
}

async function showTrending() {
  for (const keyword of keywords) {
    const movies = await searchMovies(keyword);
    for (const movie of movies.slice(0, 4)) {
      if (seen.has(movie.imdbID)) continue;
      seen.add(movie.imdbID);
      const card = createCard(movie);
      container.appendChild(card);
    }
  }
}
showTrending();
