import { createContext, useState } from "react";

export const context = createContext();

export const Contextprvider = ({ children }) => {
  let [apiData, setapiData] = useState(
    JSON.parse(localStorage.getItem("product")) || []
  );
  let [carttoggle, setcartToggle] = useState(false);
  let [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cartdata")) || []
  );
  let [registerUser, SetRegisteruser] = useState(
    JSON.parse(localStorage.getItem("registerUser"))||[]
  );
  let [loginUser, setLoginuser] = useState(
    JSON.parse(localStorage.getItem("loginUser")) || null
  );
  let increment = (id) => {
    setCart((prev) =>
      prev.map((val) => {
        return val.id === id
          ? { ...val, quantity: val.quantity + 1, price: val.price + val.price }
          : val;
      })
    );
  };
  let dincrement = (id) => {
    setCart((prev) =>
      prev
        .map((val) => {
          return val.id === id ? { ...val, quantity: val.quantity - 1 } : val;
        })
        .filter((val) => val.quantity > 0)
    );
  };

  return (
    <context.Provider
      value={{
        apiData,
        setapiData,
        carttoggle,
        setcartToggle,
        cart,
        setCart,
        increment,
        dincrement,
        registerUser,
        SetRegisteruser,
        loginUser,
        setLoginuser
      }}
    >
      {children}
    </context.Provider>
  );
};
