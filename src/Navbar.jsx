import React, { useContext } from "react";
import { Zap, ShoppingCart, LogOut } from "lucide-react";
import { NavLink } from "react-router";
import { context } from "./Context/Context";

function Navbar() {
  let { loginUser, setcartToggle, setLoginuser } = useContext(context);

  let logout = () => {
    localStorage.removeItem("loginUser");
    setLoginuser(null);
  };

  return (
    <nav className="w-full h-[72px] bg-[#0d0d0d] border-b border-white/10">
      <div className="max-w-[1600px] h-full mx-auto px-5 md:px-10 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#c6ff00] flex items-center justify-center">
            <Zap size={23} fill="black" color="black" />
          </div>

          <h1 className="text-2xl font-bold text-white">
            Sky<span className="text-[#c6ff00]">Mart</span>
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/main"
            end
            className={({ isActive }) =>
              isActive
                ? "text-[#c6ff00] font-semibold"
                : "text-gray-400 font-semibold"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/main/shop"
            className={({ isActive }) =>
              isActive
                ? "text-[#c6ff00] font-semibold"
                : "text-gray-400 font-semibold"
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/main/about"
            className={({ isActive }) =>
              isActive
                ? "text-[#c6ff00] font-semibold"
                : "text-gray-400 font-semibold"
            }
          >
            About
          </NavLink>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">

          {/* User */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-2xl border border-white/10 bg-white/[0.04]">
            <div className="w-8 h-8 rounded-xl bg-[#c6ff00] flex items-center justify-center text-black font-bold">
              {loginUser?.name?.charAt(0)}
            </div>

            <span className="text-gray-300 font-medium hidden sm:block">
              {loginUser?.name}
            </span>
          </div>

          {/* Cart */}
          <div
            className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-white hover:text-[#c6ff00] cursor-pointer transition-all"
            onClick={() => setcartToggle(true)}
          >
            <ShoppingCart size={22} />
          </div>

          {/* Logout */}
          <div
            className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 cursor-pointer transition-all"
            onClick={logout}
          >
            <LogOut size={21} />
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;