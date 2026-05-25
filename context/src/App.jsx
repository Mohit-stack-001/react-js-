import React from "react";
import "./App.css"
import ContextProvider from "./assets/content/ContextProvider";
import Login from "./component/Login";
import Profile from "./component/Profile";
const App=()=>{
  return(
   <ContextProvider>
    <h1>hello this is context api</h1>
    <Login/>
    <Profile/>
    </ContextProvider>
  )}
  export default App