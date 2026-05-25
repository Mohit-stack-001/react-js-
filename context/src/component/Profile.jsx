import React, { useContext } from "react";
import UserContext from "../assets/content/UserContext";
function Profile(){
    const {user} = useContext(UserContext)
    if (!user) return <div>PLEASE LOGIN</div>
    return <div>Welcome:.{user.username} and your password is:.{user.password}</div>
}
export default Profile
