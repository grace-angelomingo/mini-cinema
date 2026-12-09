import { changeMode } from "./theme.js";

const API_KEY = "bdcf8181";
const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get("id");

const loadingMessage = document.getElementById("LoadingMessage");
const movieDetails = document.getElementById("MovieDetails");

function formatDate(dateString) {
    if (!dateString || dateString === "N/A") {
        return "No release date available";
    }

const months = {
Jan : "01",
Feb : "02",
Mar : "03",
Apr : "04",
May : "05",
Jun : "06",
Jul : "07",
Aug : "08",
Sep : "09",
Oct : "10",
Nov : "11",
Dec : "12"
};

const dateParts = dateString.split(" ");
    if (dateParts.length !== 3) {
        return dateString; // Return the original string if it doesn't match the expected format
    }

const day = dateParts[0].padStart(2, "0");
const numMonth = months[dateParts[1]] || "00"; // Default to "00" if month is not found
const year = dateParts[2];

return `${day}/${numMonth}/${year}`;
}

async function fetchMovieDetails() {
    if (!movieId) {
        loadingMessage.textContent = "No movie ID provided in the URL. go back to the home page.";
        return;
    }

    try {
        const response = await fetch(`https://www.omdbapi.com/?i=${movieId}&plot=full&apikey=${API_KEY}`);
        const data = await response.json();

        if (data.Response === "False") {
            loadingMessage.textContent = `Error: ${data.Error}`;
            return;
        }

document.title = data.Title;
document.getElementById("MoviePoster").src = data.Poster !== "N/A" ? data.Poster : "../source/no_poster.jpg";
document.getElementById("MovieTitle").textContent = data.Title;
document.getElementById("MovieGen").textContent = data.Genre;
document.getElementById("MovieActors").textContent = data.Actors;
document.getElementById("Plot").textContent = data.Plot;
document.getElementById("MovieReleaseDate").textContent = formatDate(data.DVD);

const ratingsList = document.getElementById("RatingsList");
ratingsList.innerHTML = ""; // Clear previous ratings

if (data.Ratings && data.Ratings.length > 0) {
    data.Ratings.forEach((rating) => {
        const listItem = document.createElement("li");
        listItem.textContent = `${rating.Source}: ${rating.Value}`;
        ratingsList.appendChild(listItem);
    });

} else {
    const listItem = document.createElement("li");
    listItem.textContent = "No ratings available.";
    ratingsList.appendChild(listItem);
}

loadingMessage.style.display = "none";
movieDetails.style.display = "flex";
}

    catch (error) {
        console.error("Error while fetching movie details:", error);
        loadingMessage.textContent = `Impossible to fetch movie details. Please try again later.`;
    }
}

fetchMovieDetails();