import MovieCard from "./MovieCard";

function MovieGrid({ movies, genreMap }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} genreMap={genreMap} />
      ))}
    </div>
  );
}

export default MovieGrid;