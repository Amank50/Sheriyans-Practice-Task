import React, { useContext } from "react";
import Navbar from "../Navbar";
import Home from "../Pages/Home";
import { Routes, Route } from "react-router";
import Shop from "../Pages/Shop";
import About from "../Pages/About";
import Cart from "../Pages/Cart";
import { context } from "../Context/Context";
import ShowProduct from "../Pages/ShowProduct";
import Foter from "../Pages/Foter";
import MainRouts from "./MainRoutes";
import AuthRoutes from "./AuthRoutes";
import LoginPage from "../Pages/LoginPage";
import RegisterPage from "../Pages/RegisterPage";

function AppRoutes() {


  return (
    <>
   
      <Routes>
        <Route path="" element={<AuthRoutes />}>
          <Route path="" element={<LoginPage />} />

          <Route path="register" element={<RegisterPage />} />
        </Route>
     
        <Route path="/main" element={<MainRouts />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="about" element={<About />} />
          <Route path="single/:id" element={<ShowProduct />} />
        </Route>
      </Routes>

    </>
  );
}

export default AppRoutes;
