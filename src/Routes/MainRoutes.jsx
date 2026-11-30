import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import Foter from "../Pages/Foter";
import Navbar from "../Navbar";

import { context } from "../Context/Context";
import CartSidebar from "../Pages/Cart";

function MainRouts() {
  let { carttoggle, loginUser } = useContext(context);

  return loginUser ? (
    <>
      <Navbar />
      {carttoggle ? <CartSidebar /> : false}
      <Outlet />
      <Foter />
    </>
  ) : (
    <Navigate to="/" />
  );
}

export default MainRouts;
