import { useContext, useState } from "react";
import AppContext from "../context/AppContext";
import "./Sidebar.css";

const Sidebar = ({ setPage }) => {
  const { user, role, setUser, setRole } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("dashboard");

  const history = JSON.parse(localStorage.getItem("history") || "[]");

  const bestScore =
    history.length > 0
      ? Math.max(...history.map((h) => h.score || 0))
      : 0;

  const logout = () => {
    setUser(null);
    setRole(null);
  };

  const goTo = (page) => {
    setPage && setPage(page);
    setActive(page);
    setOpen(false);
  };

  return (
    <>
      {/* MENU BTN */}
      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* OVERLAY */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      {/* SIDEBAR */}
      <div className={`sidebar ${open ? "open" : ""}`}>

        {/* LOGO */}
        <div className="logo">⚡ QuizPro</div>

        {/* USER */}
        <div className="user-card">
          <div className="avatar">
            {user ? user[0].toUpperCase() : "G"}
          </div>
          <div>
            <h4>{user || "Guest"}</h4>
            <span>{role}</span>
          </div>
        </div>

        {/* NAV */}
        <div className="nav">

          <button
            className={active === "dashboard" ? "active" : ""}
            onClick={() => goTo("dashboard")}
          >
            🏠 Dashboard
          </button>

          {role === "student" && (
            <>
              <button
                className={active === "quiz" ? "active" : ""}
                onClick={() => goTo("quiz")}
              >
                🎮 Play Quiz
              </button>

              <button
                className={active === "result" ? "active" : ""}
                onClick={() => goTo("result")}
              >
                📊 Results
              </button>
            </>
          )}

          {role === "teacher" && (
            <>
              <button onClick={() => goTo("create")}>➕ Create</button>
              <button onClick={() => goTo("students")}>👥 Students</button>
              <button onClick={() => goTo("results")}>📈 Results</button>
            </>
          )}

        </div>

        {/* STATS */}
        {role === "student" && (
          <div className="stats-box">
            <p>📊 Attempts: {history.length}</p>
            <p>🏆 Best: {bestScore}</p>
          </div>
        )}

        {/* LOGOUT */}
        <button className="logout" onClick={logout}>
          🚪 Logout
        </button>

      </div>
    </>
  );
};

export default Sidebar;