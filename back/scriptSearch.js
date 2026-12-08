import { searchMovies } from "./api.js";
import { createCard } from "./card.js";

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

const input = document.getElementById("SearchInput");
const searchResults = document.getElementById("SearchResults");
const noResultsMessage = document.getElementById("NoResultsMessage");
const loadMoreMovies = document.getElementById("LoadMore");

const MaxPage = 3; // Maximum number of pages to load
let page = 1;
let currentQuery = "";
let timer;

async function loadSearchResults() {
  const query = currentQuery;
  loadMoreMovies.disabled = true;
  let movies = [];

  try {
    movies = await searchMovies(query, page);
  } finally {
    loadMoreMovies.disabled = false;
  }

  if (query !== currentQuery) return;

  if (movies.length === 0 && page === 1) {
    noResultsMessage.style.display = "block";
    loadMoreMovies.hidden = true;
    return;
  }

  for (const movie of movies) {
    const card = createCard(movie, { withPlot: false });
    searchResults.appendChild(card);
  }

  loadMoreMovies.hidden = movies.length < 10 || page >= MaxPage;
}

function startSearch() {
  currentQuery = input.value.trim();
  page = 1;
  searchResults.innerHTML = "";
  noResultsMessage.style.display = "none";
  loadMoreMovies.hidden = true;

  if (currentQuery.length < 3) return;
  loadSearchResults();
}

input.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(startSearch, 400);
});

loadMoreMovies.addEventListener("click", () => {
  page++;
  loadSearchResults();
});
