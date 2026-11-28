import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { getImageUrl, getMovieDetails } from "../services/movieApi";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [retryCount, setRetryCount] = useState(0);
  const [detailsState, setDetailsState] = useState({ key: "", status: "idle", movie: null, error: "" });
  const validId = /^\d+$/.test(id || "");
  const requestKey = `${id}:${retryCount}`;

  useEffect(() => {
    let isCurrent = true;

    if (!validId) return () => { isCurrent = false; };

    async function loadMovie() {
      try {
        const result = await getMovieDetails(id);
        if (isCurrent) {
          setDetailsState({ key: requestKey, status: "success", movie: result, error: "" });
        }
      } catch (requestError) {
        if (isCurrent) {
          setDetailsState({ key: requestKey, status: "error", movie: null, error: requestError.message });
        }
      }
    }

    loadMovie();
    return () => { isCurrent = false; };
  }, [id, requestKey, validId]);

  if (!validId) {
    return (
      <section className="content-section">
        <button className="back-button" type="button" onClick={() => navigate(-1)}>Back</button>
        <ErrorMessage message="This movie link is not valid. Return to the home page and choose a movie." />
      </section>
    );
  }

  const currentDetails = detailsState.key === requestKey ? detailsState : null;
  if (!currentDetails || currentDetails.status === "loading" || currentDetails.status === "idle") {
    return <Loading label="Loading movie details..." />;
  }

  if (currentDetails.status === "error" || !currentDetails.movie) {
    return (
      <section className="content-section">
        <button className="back-button" type="button" onClick={() => navigate(-1)}>Back</button>
        <ErrorMessage
          message={currentDetails.error || "Movie details are unavailable."}
          onRetry={() => setRetryCount((count) => count + 1)}
        />
      </section>
    );
  }

  const movie = currentDetails.movie;
  const director = movie.credits?.crew?.find((person) => person.job === "Director");
  const cast = movie.credits?.cast?.slice(0, 8) || [];
  const trailer = movie.videos?.results?.find((video) => video.site === "YouTube" && video.type === "Trailer");
  const title = movie.title || "Untitled movie";

  return (
    <section className="details-page">
      <button className="back-button" type="button" onClick={() => navigate(-1)}>Back to movies</button>
      <div className="detail-layout">
        {movie.poster_path ? (
          <img className="detail-poster" src={getImageUrl(movie.poster_path, "w780")} alt={`${title} poster`} />
        ) : (
          <div className="detail-poster poster-placeholder">{title}</div>
        )}
        <div className="detail-copy">
          <h1>{title}</h1>
          <div className="detail-meta">
            <span className="rating">Rating: {Number(movie.vote_average || 0).toFixed(1)} / 10</span>
            <span>Release date: {movie.release_date || "Not available"}</span>
            <span>Runtime: {movie.runtime ? `${movie.runtime} minutes` : "Not available"}</span>
          </div>
          <div className="genre-tags">
            {movie.genres?.length
              ? movie.genres.map((genre) => <span className="genre-tag" key={genre.id}>{genre.name}</span>)
              : <span className="genre-tag">Genre not available</span>}
          </div>
          <h2>Overview</h2>
          <p className="overview">{movie.overview || "No overview is available for this movie."}</p>
          {director && <p className="director"><strong>Director:</strong> {director.name}</p>}
          {cast.length > 0 && (
            <section className="credits-section">
              <h2>Cast</h2>
              <ul className="cast-list">
                {cast.map((person) => (
                  <li key={person.credit_id}>
                    {person.name}{person.character ? ` as ${person.character}` : ""}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="detail-actions">
            {trailer && (
              <a className="primary-button" href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noreferrer">
                Watch trailer
              </a>
            )}
            <button className="secondary-button" type="button" onClick={() => navigate(-1)}>Back to results</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieDetails;