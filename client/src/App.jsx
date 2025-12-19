import React, { useState, useEffect } from "react";
import SearchBar from "./Components/Searchbar";
import MovieList from "./Components/Movielist";
import MoodSelector from "./Components/MoodSelector";
import AuthForm from "./Components/AuthForm";
import "./styles/App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState("signup");
  const [currentUser, setCurrentUser] = useState(null);

  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [currentView, setCurrentView] = useState('home');
  const [selectedMood, setSelectedMood] = useState('');

  const moodMovies = {
    happy: ['The Grand Budapest Hotel', 'Paddington', 'La La Land', 'The Princess Bride'],
    sad: ['Inside Out', 'The Pursuit of Happyness', 'A Monster Calls', 'Her'],
    excited: ['Mad Max: Fury Road', 'John Wick', 'Mission Impossible', 'Fast & Furious'],
    romantic: ['The Notebook', 'Titanic', 'Casablanca', 'Before Sunset'],
    scared: ['Get Out', 'A Quiet Place', 'Hereditary', 'The Conjuring'],
    adventurous: ['Indiana Jones', 'Pirates of the Caribbean', 'The Lord of the Rings', 'Avatar']
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      setCurrentView('home');
    }
  }, []);

  const searchMovies = async (query) => {
    if (!query) return;
    setCurrentView('search');
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=852a3ca6&s=${query}`
      );
      const data = await response.json();
      console.log('Search response:', data);
      
      if (data.Search) {
        const detailedMovies = await Promise.all(
          data.Search.slice(0, 10).map(async (movie) => {
            const detailResponse = await fetch(
              `https://www.omdbapi.com/?apikey=852a3ca6&i=${movie.imdbID}`
            );
            return await detailResponse.json();
          })
        );
        console.log('Movies fetched:', detailedMovies);
        setMovies(detailedMovies);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  const handleMoodSelect = async (mood) => {
    setSelectedMood(mood);
    setCurrentView('mood');
    
    const moodMovieList = moodMovies[mood] || [];
    const moviePromises = moodMovieList.map(async (title) => {
      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=852a3ca6&t=${encodeURIComponent(title)}`
        );
        return await response.json();
      } catch (error) {
        console.error(`Error fetching ${title}:`, error);
        return null;
      }
    });
    
    const results = await Promise.all(moviePromises);
    console.log('Mood movies:', results);
    setMovies(results.filter(movie => movie && movie.Response === 'True'));
  };

  const addToWatchlist = (movie) => {
    if (!watchlist.find(item => item.imdbID === movie.imdbID)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  const removeFromWatchlist = (movieId) => {
    setWatchlist(watchlist.filter(movie => movie.imdbID !== movieId));
  };

  const showWatchlist = () => {
    setCurrentView('watchlist');
    setMovies(watchlist);
  };

  const goHome = () => {
    setCurrentView('home');
    setMovies([]);
    setSelectedMood('');
  };

  const handleSignup = async (user) => {
    try {
      const response = await fetch('http://localhost:5000/api/users/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setCurrentUser(user);
        setIsLoggedIn(true);
        setCurrentView('home');
        alert('Account created successfully!');
      } else {
        alert(data.message || 'Signup failed');
        if (data.message === 'User already exists') {
          setAuthMode("login");
        }
      }
    } catch (error) {
      console.error('Signup error:', error);
      alert('Network error. Please try again.');
    }
  };

  const handleLogin = async ({ fullName, email, password }) => {
    try {
      const response = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setCurrentUser(data.user);
        setIsLoggedIn(true);
        setCurrentView('home');
        localStorage.setItem('token', data.token);
        alert('Login successful!');
      } else {
        alert(data.message || 'Login failed');
        if (data.message === 'User not found') {
          setAuthMode("signup");
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Network error. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem('token');
    setCurrentView('home');
    setMovies([]);
    setWatchlist([]);
  };

  if (!isLoggedIn) {
    return (
      <div className="app">
        <AuthForm
          mode={authMode}
          onSignup={handleSignup}
          onLogin={handleLogin}
        />
        <p style={{textAlign: 'center', marginTop: '20px', color: '#f5f5f5'}}>
          {authMode === "signup" ? "Already have an account?" : "Need an account?"}
          <button
            onClick={() => setAuthMode(authMode === "signup" ? "login" : "signup")}
            style={{
              marginLeft: '10px',
              padding: '8px 16px',
              background: 'transparent',
              border: '2px solid #ff6b6b',
              color: '#ff6b6b',
              borderRadius: '15px',
              cursor: 'pointer'
            }}
          >
            Switch to {authMode === "signup" ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title" onClick={goHome}>Jkzmovies</h1>
        <nav className="app-nav">
          <button onClick={goHome} className={currentView === 'home' ? 'active' : ''}>Home</button>
          <button onClick={showWatchlist} className={currentView === 'watchlist' ? 'active' : ''}>
            Watchlist ({watchlist.length})
          </button>
          <button onClick={handleLogout} style={{background: '#ff4444'}}>Logout</button>
        </nav>
      </header>

      <SearchBar onSearch={searchMovies} />

      {currentView === 'home' && (
        <div className="home-content">
          <h2 className="mood-question">What's your mood today?</h2>
          <MoodSelector onMoodSelect={handleMoodSelect} />
        </div>
      )}

      {currentView === 'mood' && (
        <h3 className="mood-title">Movies for your {selectedMood} mood</h3>
      )}

      {currentView === 'watchlist' && (
        <h3 className="watchlist-title">Your Watchlist</h3>
      )}

      <MovieList
        movies={movies}
        onAddToWatchlist={addToWatchlist}
        onRemoveFromWatchlist={removeFromWatchlist}
        watchlist={watchlist}
        currentView={currentView}
      />
    </div>
  );
}

export default App;
