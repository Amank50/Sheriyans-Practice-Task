import React, { useContext, useState } from "react";
import {
  ShoppingBag,
  X,
  PackageOpen,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
} from "lucide-react";
import { context } from "../Context/Context";


function CartSidebar() {
  let { setcartToggle, cart,setCart,increment,dincrement} = useContext(context);
localStorage.setItem("cartdata",JSON.stringify(cart))


  let total  = cart.reduce((acc,val)=>{
     return val.price+acc
  },0)

  return (
    <div className="fixed inset-0 z-50 flex justify-end ">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>

      {/* Cart Sidebar */}
      <div className="relative z-10 w-full max-w-[500px] h-full bg-[#111111] border-l border-white/10 flex flex-col ">
        {/* Header */}
        <div className="h-[65px] px-8 flex items-center justify-between border-b border-gray-300">
          <div className="flex items-center gap-4">
            <ShoppingBag size={24} className="text-[#c6ff00]" />

            <h2 className="text-white text-2xl font-bold">Cart</h2>
          </div>

          <button
            className="text-gray-400 hover:text-white transition"
            onClick={() => setcartToggle((prev) => !prev)}
          >
            <X size={23} />
          </button>
        </div>
        {cart.length !== 0? (
          <>
            {/* Cart Items */}
            <div className="flex-1 p-4 space-y-4 overflow-y-scroll hide-scrollbar">
              {cart.map((val) => (
                <div
                  key={val.id}
                  className="border border-gray-400 rounded-[20px] p-4 flex gap-5"
                >
                  {/* Product Image */}
                  <div className="w-[92px] h-[80px] bg-white rounded-2xl p-2 shrink-0">
                    <img
                      src={val.image}
                      alt={val.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h2 className="text-gray-300 font-medium text-lg line-clamp-1">
                      {val.title}
                    </h2>

                    <h3 className="text-[#c6ff00] text-xl font-bold mt-2">
                      ${val.price}
                    </h3>

                    <p className="text-gray-600 font-semibold text-sm">
                      ${val.price} each
                    </p>

                    <div className="flex items-center gap-5 mt-3 text-white">
                      <button onClick={()=>dincrement(val.id)}>
                        <Minus size={17}/>
                      </button>

                      <span>{val.quantity}</span>

                      <button onClick={()=>increment(val.id)}>
                        <Plus size={17} />
                      </button>

                      <button className="ml-auto text-red-500"
                      onClick={()=>setCart((prev)=>prev.filter((elem)=>{
                       return elem.id !== val.id
                      }))}>
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Checkout Section */}
            <div className="border-t border-white/20 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-lg">Total</span>
                <h2 className="text-white text-2xl font-bold">${total.toFixed(2)}</h2>
              </div>

              <button className="w-full h-[67px] bg-[#c6ff00] text-black rounded-[20px] flex items-center justify-center gap-4 text-xl font-semibold">
                Checkout <ArrowRight size={22} />
              </button>

              <button className="w-full text-gray-600 hover:text-red-500"
              onClick={()=> setCart((prev)=>prev.filter(elem=> {
                return elem.length=0
              }))}>
                Clear cart
              </button>
            </div>
          </>
        ) : (
          /* Empty Cart */
          <div className="flex-1 flex flex-col items-center justify-center px-5">
            <div className="w-[100px] h-[100px] rounded-[30px] bg-[#1c1c1c] border border-white/10 flex items-center justify-center mb-6">
              <PackageOpen
                size={43}
                strokeWidth={1.8}
                className="text-gray-600"
              />
            </div>

            <h3 className="text-white text-xl font-semibold mb-2">
              Cart is empty
            </h3>

            <p className="text-gray-500 text-base mb-8">
              Go shop something cool!
            </p>

           
           <button className="bg-[#c6ff00] text-black font-semibold px-8 py-4 rounded-[20px]"
           onClick={() => setcartToggle((prev) => !prev)}>
              Browse Products
            </button>
      
          </div>
        )}
      </div>
    </div>
  );
}

export default CartSidebar;
