import React, { useState } from "react";
import { loginUser } from "../services/authService";
import "../styles/login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const token = await loginUser({
        email,
        password
      });

      localStorage.setItem("token", token);

      alert("Login Successful");

      window.location.href = "/";

    } catch (error) {

      console.error(error);

      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>🤖 AI Resume ATS</h1>

        <p>
          Smart Resume Screening & Job Recommendation
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;