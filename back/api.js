// api who allows to search for movies from the OMDB API
const base_url = "https://www.omdbapi.com/";
const api_key = "bdcf8181";

export async function searchMovies(query, page = 1) {
  const response = await fetch(
    `${base_url}?apikey=${api_key}&s=${encodeURIComponent(query)}&page=${page}`,
  );
  const data = await response.json();
  return data.Search || [];
}

// api who allows to get the details of a movie from the OMDB API
export async function getMovieDetails(id) {
  const response = await fetch(
    `${base_url}?apikey=${api_key}&i=${id}&plot=short`,
  );
  const data = await response.json();
  return data;
}
