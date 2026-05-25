import React from "react";
import ContextProvider from "./assets/context/ContextProvider";
import Todo from "./component/Todo";

function App() {
  return (
    <ContextProvider>
      <Todo />
    </ContextProvider>
  );
}

export default App;