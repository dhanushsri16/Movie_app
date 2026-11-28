import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar({ initialQuery = "", compact = false }) {
  const [query, setQuery] = useState(initialQuery);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setError("Enter a movie title to start searching.");
      return;
    }

    setError("");
    navigate(`/search?query=${encodeURIComponent(trimmedQuery)}`);
  }

  return (
    <div>
      <form className="hero-search" onSubmit={handleSubmit} role="search">
        <label className="search-label" htmlFor="movie-search">Movie title</label>
        <input
          id="movie-search"
          aria-label="Search movies"
          placeholder={compact ? "For example, Inception" : "Search for a movie..."}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setError("");
          }}
        />
        <button className="search-submit" type="submit">Search</button>
      </form>
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}

export default SearchBar;