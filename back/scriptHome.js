import { changeMode } from "./theme.js";
import { searchMovies } from "./api.js";
import { createCard } from "./card.js";

//We import the searchMovies function from api.js
const keywords = ["avengers", "black panther", "joker"];
const container = document.getElementById("Movies");
const seen = new Set();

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
