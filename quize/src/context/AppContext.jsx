import { createContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  return (
    <AppContext.Provider value={{ user, setUser, role, setRole }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;