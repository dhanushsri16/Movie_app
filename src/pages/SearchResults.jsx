import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import MovieGrid from "../components/MovieGrid";
import SearchBar from "../components/SearchBar";
import { getMovieGenres, searchMovies } from "../services/movieApi";

function SearchResults() {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("query")?.trim() || "";
  const [searchState, setSearchState] = useState({ query: null, status: "idle", movies: [], error: "" });
  const [genreMap, setGenreMap] = useState({});

  useEffect(() => {
    let isCurrent = true;

    async function loadGenres() {
      try {
        const genres = await getMovieGenres();
        if (isCurrent) {
          const namesById = Object.fromEntries(genres.map((genre) => [genre.id, genre.name]));
          setGenreMap(namesById);
        }
      } catch {
        // Search results remain useful without genre names.
      }
    }

    loadGenres();
    return () => { isCurrent = false; };
  }, []);

  useEffect(() => {
    let isCurrent = true;

    async function loadSearchResults() {
      if (!query) return;

      try {
        const results = await searchMovies(query);
        if (isCurrent) {
          setSearchState({ query, status: "success", movies: results, error: "" });
        }
      } catch (requestError) {
        if (isCurrent) {
          setSearchState({ query, status: "error", movies: [], error: requestError.message });
        }
      }
    }

    loadSearchResults();
    return () => { isCurrent = false; };
  }, [query]);

  const currentSearch = searchState.query === query ? searchState : null;
  const loading = Boolean(query) && (!currentSearch || currentSearch.status === "loading");
  const error = currentSearch?.error || "";
  const movies = currentSearch?.movies || [];

  return (
    <section className="content-section search-page">
      <div className="search-top">
        <div>
          <h1>{query ? `Search results for "${query}"` : "Search movies"}</h1>
          <p>Enter a movie title to find matching results.</p>
        </div>
        <SearchBar key={query} initialQuery={query} compact />
      </div>

      {loading && <Loading label="Searching movies..." />}
      {!loading && error && <ErrorMessage message={error} />}
      {!loading && !error && !query && (
        <div className="empty-panel">
          <h2>Enter a movie title</h2>
          <p>Search results will appear here.</p>
        </div>
      )}
      {!loading && !error && query && movies.length > 0 && <MovieGrid movies={movies} genreMap={genreMap} />}
      {!loading && !error && query && movies.length === 0 && (
        <div className="empty-panel">
          <h2>No movies found</h2>
          <p>Try a different title or check the spelling.</p>
        </div>
      )}
    </section>
  );
}

export default SearchResults;