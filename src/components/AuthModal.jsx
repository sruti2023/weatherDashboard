import React, { useState } from "react";

export default function AuthModal({ mode, closeModal, onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const isLogin = mode === "login";

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (isLogin) {
      const existingUser = users.find(
        (u) => u.username === username && u.password === password
      );
      if (existingUser) {
        localStorage.setItem("loggedUser", JSON.stringify(existingUser));
        onLogin(existingUser);
        closeModal();
      } else {
        alert("Invalid username or password ❌");
      }
    } else {
      if (users.some((u) => u.username === username)) {
        alert("Username already exists!");
        return;
      }
      const newUser = { username, password };
      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("loggedUser", JSON.stringify(newUser));
      onLogin(newUser);
      closeModal();
    }
  };

  return (
    <div className="modal-overlay">
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          width: "300px",
          textAlign: "center",
        }}
      >
        <h3>{isLogin ? "Sign In" : "Sign Up"}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            required
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", margin: "5px 0", padding: "8px" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", margin: "5px 0", padding: "8px" }}
          />
          <button
            type="submit"
            style={{
              background: "#0077ff",
              color: "white",
              padding: "8px 12px",
              border: "none",
              borderRadius: "5px",
              marginTop: "10px",
              cursor: "pointer",
            }}
          >
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>
        <button
          onClick={closeModal}
          style={{
            marginTop: "10px",
            background: "gray",
            color: "white",
            padding: "6px 12px",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
