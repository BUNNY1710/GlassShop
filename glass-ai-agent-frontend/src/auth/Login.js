import { useState } from "react";
import { Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";
import api from "../api/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
  try {
    const res = await api.post("/auth/login", {
      username,
      password,
    });

    // 🔥 THIS IS THE FIX
    const token =
      typeof res.data === "string"
        ? res.data
        : res.data.token;

    localStorage.setItem("token", token);

    console.log("JWT saved:", token); // 👈 VERIFY

    navigate("/dashboard");
  } catch (err) {
    setError("Invalid username or password");
  }
};

  return (
    <div style={container}>
      <h2>🔐 Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>
  New user? <Link to="/register">Register</Link>
</p>

    </div>
  );
}

const container = {
  width: "300px",
  margin: "100px auto",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

export default Login;
