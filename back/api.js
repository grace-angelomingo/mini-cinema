// api qui permet de récupérer les films depuis l'API OMDB
const base_url = "https://www.omdbapi.com/";
const api_key = "bdcf8181";

export async function searchMovies(query, page = 1) {
  const response = await fetch(
    `${base_url}?apikey=${api_key}&s=${encodeURIComponent(query)}&page=${page}`,
  );
  const data = await response.json();
  return data.Search || [];
}
