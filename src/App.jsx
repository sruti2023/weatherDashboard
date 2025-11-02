import React, { useState } from "react";
import WeatherDashboard from "./Dashboard";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("signup"); // start on signup
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleSignup = (username, password) => {
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }
    localStorage.setItem("weatherUser", JSON.stringify({ username, password }));
    alert("Account created successfully! Now please sign in.");
    setPage("signin");
    setError("");
  };

  const handleSignin = (username, password) => {
    const savedUser = JSON.parse(localStorage.getItem("weatherUser"));
    if (!savedUser) {
      setError("No user found. Please sign up first.");
      return;
    }
    if (
      savedUser.username === username &&
      savedUser.password === password
    ) {
      setUser(savedUser);
      setPage("dashboard");
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  if (page === "dashboard" && user) {
    return <WeatherDashboard user={user} />;
  }

  return (
    <div className="auth-container">
      <h2>{page === "signin" ? "Sign In" : "Sign Up"}</h2>

      <input id="username" placeholder="Username" />
      <input id="password" type="password" placeholder="Password" />

      {error && <p className="error">{error}</p>}

      {page === "signin" ? (
        <>
          <button
            onClick={() =>
              handleSignin(
                document.getElementById("username").value,
                document.getElementById("password").value
              )
            }
          >
            Sign In
          </button>
          <p>
            Don’t have an account?{" "}
            <span className="link" onClick={() => setPage("signup")}>
              Sign Up
            </span>
          </p>
        </>
      ) : (
        <>
          <button
            onClick={() =>
              handleSignup(
                document.getElementById("username").value,
                document.getElementById("password").value
              )
            }
          >
            Create Account
          </button>
          <p>
            Already have an account?{" "}
            <span className="link" onClick={() => setPage("signin")}>
              Sign In
            </span>
          </p>
        </>
      )}
    </div>
  );
}
