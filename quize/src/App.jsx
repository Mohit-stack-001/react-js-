import { useContext } from "react";
import AppContext from "./context/AppContext";
import "./App.css"

import Login from "./components/Login";
import Teacher from "./PAGES/Teacher";
import Student from "./PAGES/Student";

function App() {
  const { user, role } = useContext(AppContext);

  // अगर user login नहीं है
  if (!user) {
    return <Login />;
  }

  if (role === "teacher") {
    return <Teacher />;
  }

  return <Student />;
}

export default App;