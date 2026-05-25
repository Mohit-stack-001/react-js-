// Signup.jsx

import { useState } from "react";
import "./Login.css";

const Signup = ({ onSwitch }) => {
  const [formData, setFormData] = useState({
    name: "",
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

  const handleSignup = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed");
        setLoading(false);
        return;
      }

      alert("Account created successfully ✅");

      // ✅ Redirect to login
      onSwitch();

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
        <a href="#">
          <img
            src="./Img/logo.png"
            alt="logo"
            className="logo"
          />
        </a>
      </nav>

      <div className="form-wrapper">
        <h2>Sign Up</h2>

        {error && (
          <span className="error-text">
            {error}
          </span>
        )}

        <form onSubmit={handleSignup}>
          <div className="form-control">
            <input
              type="text"
              name="name"
              required
              onChange={handleChange}
            />
            <label>Full Name</label>
          </div>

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

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading
              ? "Creating..."
              : "Sign Up"}
          </button>
        </form>

        <div className="form-footer">
          <p>
            Already have an account?{" "}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onSwitch();
              }}
            >
              Sign In
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Signup;