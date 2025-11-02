import { useState } from "react";
import "./signin.css";

export default function SignIn({ onClose, onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("userData"));

    if (savedUser && username === savedUser.username && password === savedUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      onLoginSuccess();
      onClose();
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Sign In</h3>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
        {error && <p className="error">{error}</p>}
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
    </div>
  );
}
