import { useState } from "react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../services/movieApi";

function MovieCard({ movie, genreMap = {} }) {
  const [imageFailed, setImageFailed] = useState(false);
  const title = movie.title || movie.name || "Untitled movie";
  const year = (movie.release_date || "").slice(0, 4) || "Year unknown";
  const firstGenre = (movie.genre_ids || [])
    .map((id) => genreMap[id])
    .find(Boolean);

  return (
    <article className="movie-card">
      <Link className="card-link" to={`/movie/${movie.id}`} aria-label={`View details for ${title}`}>
        <div className="poster-wrap">
          {movie.poster_path && !imageFailed ? (
            <img
              className="poster-image"
              src={getImageUrl(movie.poster_path)}
              alt={`${title} poster`}
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="poster-placeholder">No poster available</div>
          )}
          <span className="poster-score">
            Rating: {Number(movie.vote_average || 0).toFixed(1)} / 10
          </span>
        </div>
        <div className="card-info">
          <h3 className="card-title" title={title}>{title}</h3>
          <div className="card-meta">
            <span>Year: {year}</span>
            <span>{firstGenre || "Movie"}</span>
          </div>
          <span className="view-details">View details</span>
        </div>
      </Link>
    </article>
  );
}

export default MovieCard;