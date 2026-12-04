// We set up 2 modes, light and dark
const button = document.querySelector("#button");

function changeMode() {
  document.body.classList.toggle("DarkMode");

  if (document.body.classList.contains("DarkMode")) {
    button.textContent = "Light mode ☀️";
  } else {
    button.textContent = "Dark mode 🌙";
  }
}
button.addEventListener("click", changeMode);

//We import the searchMovies function from api.js
import { searchMovies, getMovieDetails } from "./api.js";
const keywords = ["avengers", "black panther", "joker"];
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

  // We add a "know more" text to the link, which will be displayed when the user hovers over the card.
  const KnowMore = document.createElement("span");
  KnowMore.textContent = "View More Details";
  KnowMore.classList.add("KnowMore");

  // We add a plot to the card, which will be displayed when the user hovers over the card.
  const plot = document.createElement("p");
  plot.classList.add("plot");

  link.appendChild(img);
  link.appendChild(title);
  link.appendChild(plot);
  link.appendChild(KnowMore);

  // We import the getMovieDetails function from api.js
  getMovieDetails(movie.imdbID).then((details) => {
    plot.textContent =
      details.Plot && details.Plot !== "N/A"
        ? details.Plot
        : "Aucun résumé disponible.";
  });

  return link;
}

// We will limit the number of pages to load to 3, and we will hide the "Load More" button when we reach the maximum number of pages.
const MaxPage = 3; // Maximum number of pages to load
let page = 1;
const LoadMore = document.getElementById("LoadMore");

async function showTrending(page) {
  LoadMore.disabled = true;
  let added = 0;
  try {
    for (const keyword of keywords) {
      const movies = await searchMovies(keyword, page);
      for (const movie of movies.slice(0, 3)) {
        if (seen.has(movie.imdbID)) continue;
        seen.add(movie.imdbID);
        const card = createCard(movie);
        container.appendChild(card);
        added++;
      }
    }
  } finally {
    LoadMore.disabled = false;
  }

  if (added === 0 || page >= MaxPage) {
    LoadMore.hidden = true;
  }
  LoadMore.disabled = false;
}

LoadMore.addEventListener("click", () => {
  page++;
  showTrending(page);
});

showTrending(page);
