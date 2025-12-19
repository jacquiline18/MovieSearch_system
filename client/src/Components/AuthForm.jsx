import React, { useState } from "react";
import "../styles/AuthForm.css";

function AuthForm({ onSignup, onLogin, mode }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "signup") {
      onSignup({ fullName, email, password });
    } else {
      onLogin({ fullName, email, password });
    }
  };

  return (
    <div className="auth-container">
      <h1 className="welcome-title">
        <span className="dancing-text">Welcome</span>
        <span className="dancing-text">to</span>
        <span className="dancing-text">JKzmovies</span>
      </h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 className="form-title">{mode === "signup" ? "Welcome to JKz movies ! Sign Up" : "Log In"}</h2>
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{mode === "signup" ? "Create Account" : "Login"}</button>
      </form>
    </div>
  );
}

export default AuthForm;
