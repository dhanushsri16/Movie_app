import { useEffect, useState } from "react";
import CategoryFilter from "../components/CategoryFilter";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import MovieGrid from "../components/MovieGrid";
import SearchBar from "../components/SearchBar";
import { getMovieGenres, getMoviesByGenre, getPopularMovies } from "../services/movieApi";

function Home() {
  const [movies, setMovies] = useState([]);
  const [genreMap, setGenreMap] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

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
        // Genre names are optional. Movies can still be browsed without them.
      }
    }

    loadGenres();
    return () => { isCurrent = false; };
  }, []);

  useEffect(() => {
    let isCurrent = true;

    async function loadMovies() {
      try {
        const results = selectedCategory === null
          ? await getPopularMovies()
          : await getMoviesByGenre(selectedCategory);

        if (isCurrent) {
          setMovies(results);
          setError("");
        }
      } catch (requestError) {
        if (isCurrent) {
          setMovies([]);
          setError(requestError.message);
        }
      } finally {
        if (isCurrent) setLoading(false);
      }
    }

    loadMovies();
    return () => { isCurrent = false; };
  }, [selectedCategory, retryCount]);

  function handleCategorySelect(categoryId) {
    setSelectedCategory(categoryId);
    setLoading(true);
    setError("");
  }

  function handleRetry() {
    setLoading(true);
    setError("");
    setRetryCount((count) => count + 1);
  }

  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="section-kicker">Movie Explorer</p>
          <h1>Find a movie to watch</h1>
          <p>Search for a title or browse popular movies by genre.</p>
          <SearchBar />
        </div>
      </section>
      <section className="content-section" id="popular">
        <div className="section-heading">
          <h2>{selectedCategory === null ? "Popular movies" : `${genreMap[selectedCategory] || "Selected genre"} movies`}</h2>
        </div>
        <CategoryFilter selectedCategory={selectedCategory} onSelect={handleCategorySelect} />
        {loading && <Loading label="Loading movies..." />}
        {!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}
        {!loading && !error && movies.length > 0 && <MovieGrid movies={movies} genreMap={genreMap} />}
        {!loading && !error && movies.length === 0 && (
          <div className="empty-panel">
            <h2>No movies found</h2>
            <p>Choose another genre and try again.</p>
          </div>
        )}
      </section>
    </>
  );
}

export default Home;