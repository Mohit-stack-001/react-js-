// Login.jsx

import { useState } from "react";
import "./Login.css";

const Login = ({ onLogin, onSwitch }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      let data;

      try {
        data = await res.json();
      } catch {
        setError("Invalid server response");
        setLoading(false);
        return;
      }

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // ✅ Save token & user safely
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );
      }

      // ✅ Redirect to chat
      onLogin();

    } catch (err) {
      console.error(err);
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <nav>
        <img
          src="./Img/logo.png"
          alt="logo"
          className="logo"
        />
      </nav>

      <div className="form-wrapper">
        <h2>Sign In</h2>

        {error && (
          <span className="error-text">
            {error}
          </span>
        )}

        <form onSubmit={handleLogin}>
          <div className="form-control">
            <input
              type="email"
              name="email"
              required
              onChange={handleChange}
            />
            <label>Email</label>
          </div>

          <div className="form-control">
            <input
              type="password"
              name="password"
              required
              onChange={handleChange}
            />
            <label>Password</label>
          </div>

          <div className="form-help">
            <div className="remember-me">
              <input type="checkbox" />
              <label>Remember me</label>
            </div>

            <span className="help-link">
              Need help?
            </span>
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Sign In"}
          </button>
        </form>

        <div className="form-footer">
          <p>
            New user?{" "}
            <button
              type="button"
              className="link-btn"
              onClick={onSwitch}
            >
              Create account
            </button>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;