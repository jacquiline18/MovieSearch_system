import React, { useState, useEffect } from "react";
import SearchBar from "./Components/Searchbar";
import MovieList from "./Components/Movielist";
import MoodSelector from "./Components/MoodSelector";
import AuthForm from "./Components/AuthForm";
import API_BASE_URL from "./config/api";
import "./styles/App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState("signup");
  const [currentUser, setCurrentUser] = useState(null);

  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [currentView, setCurrentView] = useState("home");
  const [selectedMood, setSelectedMood] = useState("");

  const moodMovies = {
    happy: ["The Grand Budapest Hotel", "Paddington", "La La Land", "The Princess Bride"],
    sad: ["Inside Out", "The Pursuit of Happyness", "A Monster Calls", "Her"],
    excited: ["Mad Max: Fury Road", "John Wick", "Mission Impossible", "Fast & Furious"],
    romantic: ["The Notebook", "Titanic", "Casablanca", "Before Sunset"],
    scared: ["Get Out", "A Quiet Place", "Hereditary", "The Conjuring"],
    adventurous: ["Indiana Jones", "Pirates of the Caribbean", "The Lord of the Rings", "Avatar"]
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const searchMovies = async (query) => {
    if (!query) return;
    setCurrentView("search");

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=852a3ca6&s=${query}`
      );
      const data = await res.json();

      if (data.Search) {
        const detailed = await Promise.all(
          data.Search.slice(0, 10).map(async (m) => {
            const r = await fetch(
              `https://www.omdbapi.com/?apikey=852a3ca6&i=${m.imdbID}`
            );
            return r.json();
          })
        );
        setMovies(detailed);
      } else {
        setMovies([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSignup = async (user) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/users/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const data = await res.json();

      if (res.ok) {
        setCurrentUser(data.user);
        setIsLoggedIn(true);
        alert("Signup successful!");
      } else {
        alert(data.message);
        if (data.message === "User already exists") {
          setAuthMode("login");
        }
      }
    } catch (err) {
      alert("Signup failed");
    }
  };

  const handleLogin = async ({ email, password }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setCurrentUser(data.user);
        setIsLoggedIn(true);
        localStorage.setItem("token", data.token);
        alert("Login successful!");
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Login failed");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem("token");
  };

  if (!isLoggedIn) {
    return (
      <div className="app">
        <AuthForm mode={authMode} onSignup={handleSignup} onLogin={handleLogin} />
        <button onClick={() => setAuthMode(authMode === "signup" ? "login" : "signup")}>
          Switch to {authMode === "signup" ? "Login" : "Sign Up"}
        </button>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 onClick={() => setCurrentView("home")}>Jkzmovies</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <SearchBar onSearch={searchMovies} />
      <MoodSelector onMoodSelect={setSelectedMood} />

      <MovieList
        movies={movies}
        watchlist={watchlist}
        onAddToWatchlist={(m) => setWatchlist([...watchlist, m])}
        onRemoveFromWatchlist={(id) =>
          setWatchlist(watchlist.filter((m) => m.imdbID !== id))
        }
      />
    </div>
  );
}

export default App;
