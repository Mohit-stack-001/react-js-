// App.jsx

import { useState } from "react";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Chat from "./pages/Chat";
import Home from "./pages/Home";

function App() {

  // ✅ Always start from Home
  const [page, setPage] = useState("home");

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setPage("home");
  };

  // =========================
  // HOME PAGE
  // =========================
  if (page === "home") {
    return (
      <Home
        goToLogin={() => setPage("login")}
        goToSignup={() => setPage("signup")}
        goToApp={() => setPage("chat")}
      />
    );
  }

  // =========================
  // CHAT PAGE
  // =========================
  if (page === "chat") {
    return (
      <Chat
        onLogout={handleLogout}
      />
    );
  }

  // =========================
  // SIGNUP PAGE
  // =========================
  if (page === "signup") {
    return (
      <Signup
        onSwitch={() => setPage("login")}
      />
    );
  }

  // =========================
  // LOGIN PAGE
  // =========================
  return (
    <Login
      onLogin={() => setPage("chat")}
      onSwitch={() => setPage("signup")}
    />
  );
}

export default App;