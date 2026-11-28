const API_BASE = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/";

async function request(path, parameters = {}) {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY?.trim();

  if (!apiKey || apiKey === "YOUR_API_KEY") {
    throw new Error("Add your TMDB API key to the .env file, then restart the development server.");
  }

  const url = new URL(`${API_BASE}${path}`);
  const queryParameters = new URLSearchParams({
    api_key: apiKey,
    language: "en-US",
    ...parameters,
  });
  url.search = queryParameters.toString();

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error("Unable to reach TMDB. Check your internet connection and try again.");
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("TMDB did not accept this API key. Check your .env value.");
    }
    if (response.status === 404) {
      throw new Error("That movie could not be found.");
    }
    throw new Error(`Movie service error (${response.status}). Please try again shortly.`);
  }

  return response.json();
}

export function getImageUrl(path, size = "w500") {
  return path ? `${IMAGE_BASE}${size}${path}` : "";
}

export async function getPopularMovies() {
  const data = await request("/movie/popular", { page: "1" });
  return data.results ?? [];
}

export async function searchMovies(query) {
  const data = await request("/search/movie", {
    query: query.trim(),
    include_adult: "false",
    page: "1",
  });
  return data.results ?? [];
}

export function getMovieDetails(id) {
  return request(`/movie/${encodeURIComponent(id)}`, {
    append_to_response: "credits,videos",
  });
}

export async function getMoviesByGenre(genreId) {
  const data = await request("/discover/movie", {
    with_genres: String(genreId),
    sort_by: "popularity.desc",
    page: "1",
  });
  return data.results ?? [];
}

export async function getMovieGenres() {
  const data = await request("/genre/movie/list");
  return data.genres ?? [];
}