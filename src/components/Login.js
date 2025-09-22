import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "./api";
import "../App.css";

const Login = ({ setIsLoggedIn }) => {  // <-- receive it as a prop
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const result = await loginUser(username, password);

      if (result === "Login successful") {
        localStorage.setItem("token", "loggedin"); // or actual JWT
        setMessage("");
        setIsLoggedIn(true);   // <-- update App.js state immediately
        navigate("/normal-news");
      } else {
        setMessage(result);
      }
    } catch (err) {
      setMessage("Login failed");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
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
      {message && <p className="message">{message}</p>}
      <p>
        Don't have an account? <a href="/signup">Sign Up</a>
      </p>
    </div>
  );
};

export default Login;
