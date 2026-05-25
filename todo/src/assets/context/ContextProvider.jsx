import React, { useState } from "react";
import UserContext from "./UserContext";

const ContextProvider = ({ children }) => {
  const [task, setTask] = useState([]);

  return (
    <UserContext.Provider value={{ task, setTask }}>
      {children}
    </UserContext.Provider>
  );
};

export default ContextProvider;