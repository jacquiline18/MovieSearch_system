import React from "react";
import MovieCard from "./Moviecard";
import "../styles/Movielist.css";


function MovieList({ movies, onAddToWatchlist, onRemoveFromWatchlist, watchlist, currentView }) {
  console.log('MovieList received movies:', movies);
  
  if (!movies || movies.length === 0) {
    const message = currentView === 'watchlist' 
      ? "Your watchlist is empty. Add some movies!"
      : "No movies found. Try searching or select a mood!";
    return <p className="no-results">{message}</p>;
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          onAddToWatchlist={onAddToWatchlist}
          onRemoveFromWatchlist={onRemoveFromWatchlist}
          watchlist={watchlist}
          currentView={currentView}
        />
      ))}
    </div>
  );
}

export default MovieList;
