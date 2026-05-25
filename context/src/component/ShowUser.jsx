import React from "react";
import { useContext } from "react";
import UserContext from "../assets/content/UserContext";
const ShowUser = () =>{
    const {user}= useContext(UserContext)
    return(
        <div>
            <h1>{user.username}</h1>
            <h1>{user.password}</h1>
        </div>
    )
}
export default ShowUser