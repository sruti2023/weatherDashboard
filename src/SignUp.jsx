import { useState } from "react";
import "./SignIn.css";

export default function SignUp({ onClose }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify({ username, password }));
    setMsg("✅ Account created! You can now sign in.");
    setUsername("");
    setPassword("");
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Sign Up</h3>
        <form onSubmit={handleSignUp}>
          <input
            type="text"
            placeholder="Choose username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Choose password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Create Account</button>
        </form>
        {msg && <p className="success">{msg}</p>}
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
    </div>
  );
}
