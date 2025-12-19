import React, { useState } from "react";
import "../styles/Moviecard.css";
import FeedbackForm from "./Feedbackform.jsx";


function MovieCard({ movie, onAddToWatchlist, onRemoveFromWatchlist, watchlist, currentView }) {
  const [showDetails, setShowDetails] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const isInWatchlist = watchlist?.some(item => item.imdbID === movie.imdbID);

  const handleWatchlistToggle = () => {
    if (isInWatchlist) {
      onRemoveFromWatchlist(movie.imdbID);
    } else {
      onAddToWatchlist(movie);
    }
  };

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
          alt={movie.Title}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x450?text=No+Image";
          }}
        />
        <button 
          className={`watchlist-btn ${isInWatchlist ? 'in-watchlist' : ''}`}
          onClick={handleWatchlistToggle}
          title={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          {isInWatchlist ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <div className="movie-meta">
          <span className="year">{movie.Year}</span>
          {movie.Runtime && <span className="runtime">{movie.Runtime}</span>}
          {movie.imdbRating && movie.imdbRating !== 'N/A' && (
            <span className="rating">⭐ {movie.imdbRating}</span>
          )}
        </div>
        
        {movie.Genre && (
          <p className="genre">{movie.Genre}</p>
        )}
        
        {movie.Plot && movie.Plot !== 'N/A' && (
          <p className="plot">{movie.Plot.length > 100 ? movie.Plot.substring(0, 100) + '...' : movie.Plot}</p>
        )}
        
        <div className="movie-actions">
          <button 
            className="details-btn"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Hide Details' : 'Show Details'}
          </button>
          <button 
            className="feedback-btn"
            onClick={() => setShowFeedback(true)}
          >
            Add Feedback
          </button>
        </div>
        
        {showDetails && (
          <div className="movie-details">
            {movie.Director && movie.Director !== 'N/A' && (
              <p><strong>Director:</strong> {movie.Director}</p>
            )}
            {movie.Actors && movie.Actors !== 'N/A' && (
              <p><strong>Cast:</strong> {movie.Actors}</p>
            )}
            {movie.Awards && movie.Awards !== 'N/A' && (
              <p><strong>Awards:</strong> {movie.Awards}</p>
            )}
          </div>
        )}
        
        <div className="external-links">
          <a
            href={`https://www.rottentomatoes.com/search?search=${encodeURIComponent(movie.Title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rt-link"
          >
            🍅 Rotten Tomatoes
          </a>
          <a
            href={`https://www.imdb.com/title/${movie.imdbID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="imdb-link"
          >
            🎥 IMDb
          </a>
        </div>
      </div>

      {showFeedback && (
        <FeedbackForm
          movie={movie}
          onClose={() => setShowFeedback(false)}
          onSave={() => {}}
        />
      )}
    </div>
  );
}

export default MovieCard;
