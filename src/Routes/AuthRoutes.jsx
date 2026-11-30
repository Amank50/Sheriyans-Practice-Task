import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import { context } from "../Context/Context";

function AuthRoutes() {
  let { loginUser } = useContext(context);

 if(loginUser){
    return <Navigate to='/main'/>
 }
 return <Outlet/>
}

export default AuthRoutes;