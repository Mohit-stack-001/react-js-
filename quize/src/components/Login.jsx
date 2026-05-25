import { useContext, useState } from "react";
import AppContext from "../context/AppContext";
import "./Login.css";

const Login = () => {
  const { setUser, setRole } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: "",
    role: "student",
  });

  const [error, setError] = useState("");

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // clear error while typing
    if (error) setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Name is required");
      return;
    }

    setUser(formData.name);
    setRole(formData.role);
  };

  return (
    <div className="login-page">
      
      {/* NAVBAR */}
      <nav className="navbar">
        <img src="/Img/Logo.png" alt="logo" />
      </nav>

      {/* LOGIN CARD */}
      <main className="form-wrapper">

        <header className="form-header">
          <h2>Sign In</h2>
          <p className="subtitle">Access your dashboard</p>
        </header>

        <form onSubmit={handleLogin} autoComplete="off">

          {/* NAME FIELD */}
          <div className={`form-control ${error ? "error" : ""}`}>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
            />
            <label>Your Name</label>
          </div>

          {/* ERROR MESSAGE */}
          {error && <span className="error-text">{error}</span>}

          {/* ROLE FIELD */}
          <div className="form-control">
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="select-box"
            >
              <option value="student">👨‍🎓 Student</option>
              <option value="teacher">👨‍🏫 Teacher</option>
            </select>
          </div>

          {/* BUTTON */}
          <button type="submit" className="login-btn">
            Continue →
          </button>

          {/* HELP SECTION */}
          <div className="form-help">
            <span>Choose role to proceed</span>
            <a href="#">Need help?</a>
          </div>

        </form>

        {/* FOOTER */}
        <footer className="form-footer">
          <p>
            New here? <a href="#">Create account</a>
          </p>

          <small>
            Your session is stored locally for quick access.
          </small>
        </footer>

      </main>
    </div>
  );
};

export default Login;