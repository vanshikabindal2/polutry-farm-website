
import { useState } from "react";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import "./Login.css";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://backend-psi-six-96.vercel.app/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Invalid email or password"
        );
      }

      if (!result.token) {
        throw new Error("Login token was not received");
      }

      sessionStorage.setItem("adminToken", result.token);

      onLogin(result.token);

    } catch (error) {
      setError(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-login-page">
      <form
        className="admin-login-card"
        onSubmit={handleLogin}
      >
        <div className="login-heading">
          <h1>CoopFarm</h1>
          <p>Admin Panel Login</p>
        </div>

        <div className="login-field">
          <label htmlFor="admin-email">
            Email Address
          </label>

          <div className="login-input-box">
            <FaEnvelope className="login-icon" />

            <input
              id="admin-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              required
            />
          </div>
        </div>

        <div className="login-field">
          <label htmlFor="admin-password">
            Password
          </label>

          <div className="login-input-box">
            <FaLock className="login-icon" />

            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              required
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {error && (
          <p className="login-error">{error}</p>
        )}

        <button
          type="submit"
          className="admin-login-btn"
          disabled={loading}
        >
          {loading ? "Please wait..." : "Login"}
        </button>
      </form>
    </section>
  );
}

export default Login;
