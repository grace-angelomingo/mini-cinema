import { getMovieDetails } from "./api.js";

export function createCard(movie, { withPlot = true } = {}) {
  const link = document.createElement("a");
  link.href = `movie.html?id=${movie.imdbID}`;
  link.classList.add("CardLink");

const defaultPoster = "../source/no_poster.jpg";

  const img = document.createElement("img");
  img.src = movie.Poster !== "N/A" ? movie.Poster : "../source/no_poster.jpg";
  img.alt = movie.Title;

  img.onerror = function () {
  this.onerror = null;
  this.src = defaultPoster;
};

  const title = document.createElement("h3");
  title.textContent = `${movie.Title} (${movie.Year})`;

  const KnowMore = document.createElement("span");
  KnowMore.textContent = "View More Details";
  KnowMore.classList.add("KnowMore");

  link.appendChild(img);
  link.appendChild(title);

  if (withPlot) {
    const plot = document.createElement("p");
    plot.classList.add("plot");
    link.appendChild(plot);

    getMovieDetails(movie.imdbID).then((details) => {
      plot.textContent =
        details.Plot && details.Plot !== "N/A"
          ? details.Plot
          : "No summary available.";
    });
  }

  link.appendChild(KnowMore);
  return link;
}
