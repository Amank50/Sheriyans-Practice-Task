
import React, { useEffect, useState } from "react";

import {
  Zap,
  Package,
  ShoppingCart,
  ShoppingBag,
  Star,
  Tag,
  ShieldCheck,
} from "lucide-react";
import { useContext } from "react";
import { context } from "../Context/Context";
import axios from "axios";
import { NavLink } from "react-router";

function Home() {
  let {setCart,loginUser}=useContext(context)
  let [tranding,setTranding]=useState([])
  let trandingandarival  = async()=>{
    try{
      let res =  await axios(`https://fakestoreapi.com/products`)
    setTranding(res.data)

    }
    catch(error){
      console.log('hi error from ',error)
    }
  
  }

  useEffect(()=>{
    trandingandarival()
  },[])

  return (
    <div className="min-h-screen w-full bg-[#0d0d0d] text-white">

      <main className="mx-auto w-full max-w-[1400px] px-5 py-8 lg:px-12">

        {/* Welcome Banner */}
        <section className="flex min-h-[220px] items-center justify-between rounded-2xl border border-gray-500 px-8 py-8 md:px-12">
          <div>
            <p className="mb-3 text-xs font-semibold text-[#c6ff00]">
              GOOD EVENING 👋
            </p>

            <h1 className="text-3xl font-bold md:text-5xl">
              Welcome back,
              <br />
              <span className="text-[#c6ff00]">{loginUser.name}</span>
            </h1>

            <p className="mt-3 text-sm text-gray-400">
              Discover today's picks – hand-curated products across
              <br className="hidden sm:block" />
              electronics, fashion and more.
            </p>

            <div className="mt-6 flex gap-3">
           <NavLink to='/main/shop'>
           <button className="rounded-lg bg-[#c6ff00] px-5 py-3 text-sm font-semibold text-black">
                Shop Now →
              </button>
           </NavLink>

              <button className="rounded-lg border border-gray-600 px-5 py-3 text-sm">
                View All Products
              </button>
            </div>
          </div>

          <div className="hidden flex-col gap-3 sm:flex">
            <div className="flex h-20 w-32 flex-col items-center justify-center rounded-xl border border-[#c6ff00]/40 bg-[#c6ff00]/10">
              <h2 className="text-3xl font-bold text-[#c6ff00]">20+</h2>
              <p className="text-xs text-gray-400">Products Available</p>
            </div>

            <div className="flex h-20 w-32 flex-col items-center justify-center rounded-xl border border-gray-500">
              <h2 className="text-xl font-bold">Free</h2>
              <p className="text-xs text-gray-400">Delivery on $250+</p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">

          <div className="flex items-center gap-4 rounded-xl border border-gray-600 p-5">
            <Package className="text-[#c6ff00]" size={25} />
            <div>
              <h3 className="text-xl font-bold">7</h3>
              <p className="text-sm">Cart Items</p>
              <p className="text-xs text-gray-500">In your bag</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-gray-600 p-5">
            <ShoppingCart className="text-blue-400" size={25} />
            <div>
              <h3 className="text-xl font-bold">$1514.93</h3>
              <p className="text-sm">Cart Value</p>
              <p className="text-xs text-gray-500">Ready to checkout</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-gray-600 p-5">
            <Star className="text-yellow-400" size={25} />
            <div>
              <h3 className="text-xl font-bold">5</h3>
              <p className="text-sm">Top Products</p>
              <p className="text-xs text-gray-500">Highly rated</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-gray-600 p-5">
            <Tag className="text-purple-400" size={25} />
            <div>
              <h3 className="text-xl font-bold">6</h3>
              <p className="text-sm">Categories</p>
              <p className="text-xs text-gray-500">To explore</p>
            </div>
          </div>

        </section>

        {/* Categories */}
        <section className="mt-9">
          <div className="mb-5 flex justify-between">
            <h2 className="text-xl font-bold">Shop by Category</h2>
            <NavLink to='/main/shop'>
            <span className="text-sm text-[#c6ff00]">View All →</span>
            </NavLink>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

            <div className="flex h-28 flex-col items-center justify-center rounded-xl bg-white text-gray-800">
              <span className="text-3xl">💻</span>
              <p className="mt-2 text-sm font-semibold">Electronics</p>
              <p className="text-xs text-gray-400">17 Items</p>
            </div>

            <div className="flex h-28 flex-col items-center justify-center rounded-xl bg-white text-gray-800">
              <span className="text-3xl">📦</span>
              <p className="mt-2 text-sm font-semibold">Clothing</p>
              <p className="text-xs text-gray-400">2 Items</p>
            </div>

            <div className="flex h-28 flex-col items-center justify-center rounded-xl bg-white text-gray-800">
              <span className="text-3xl">🪑</span>
              <p className="mt-2 text-sm font-semibold">Furniture</p>
              <p className="text-xs text-gray-400">3 Items</p>
            </div>

            <div className="flex h-28 flex-col items-center justify-center rounded-xl bg-white text-gray-800">
              <span className="text-3xl">🏠</span>
              <p className="mt-2 text-sm font-semibold">Home</p>
              <p className="text-xs text-gray-400">16 Items</p>
            </div>

            <div className="flex h-28 flex-col items-center justify-center rounded-xl bg-white text-gray-800">
              <span className="text-3xl">⚽</span>
              <p className="mt-2 text-sm font-semibold">Sports</p>
              <p className="text-xs text-gray-400">8 Items</p>
            </div>

            <div className="flex h-28 flex-col items-center justify-center rounded-xl bg-white text-gray-800">
              <span className="text-3xl">🎧</span>
              <p className="mt-2 text-sm font-semibold">Accessories</p>
              <p className="text-xs text-gray-400">6 Items</p>
            </div>

          </div>
        </section>

        {/* Top Rated & New Arrivals */}
        <section className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Top Rated */}
          <div className="rounded-2xl bg-white p-6 text-gray-900">

            <div className="mb-5 flex justify-between">
              <h2 className="flex items-center gap-2 font-bold">
                <Star size={18} className="text-yellow-500" />
                Top Rated
              </h2>
              <span className="text-xs text-lime-600">See all →</span>
            </div>

            <div className="space-y-3">
              {
               tranding.slice(0,5).map((val)=>{
                return(
                  <div key={val.id}className="flex items-center justify-between rounded-lg border p-3">

                  <div className="flex items-center gap-3">
                    <img
                      src={val.image}
                      alt={val.title}
                      className="h-12 w-12 rounded-lg bg-gray-100 object-contain p-1"
                    />
                
                    <span className="text-sm font-bold text-lime-600">
                      ${val.price}
                    </span>
                  </div>
                
                  <button className="rounded-lg bg-[#c6ff00]/20 p-2 text-lime-700 transition-all duration-200 hover:scale-110 hover:bg-[#c6ff00] hover:text-black hover:shadow-[0_0_12px_#c6ff00]"
                  onClick={()=>setCart((prev)=>[...prev,{...val,quantity:1}])}>
                    <ShoppingBag size={18} />
                  </button>
                
                </div>
                )
               })
              }
             

             
            </div>
          </div>

          {/* New Arrivals */}
          <div className="rounded-2xl bg-white p-6 text-gray-900">

            <div className="mb-5 flex justify-between">
              <h2 className="flex items-center gap-2 font-bold">
                <Zap size={18} className="text-lime-500" />
                New Arrivals
              </h2>
              <span className="text-xs text-lime-600">See all →</span>
            </div>

            <div className="space-y-3">
{
  tranding.slice(0,5).map((val)=>{
    return(

<div key={val.id} className="flex items-center justify-between rounded-lg border p-3">

<div className="flex items-center gap-3">
  <img
    src={val.image}
    alt={val.title}
    className="h-12 w-12 rounded-lg bg-gray-100 object-contain p-1"
  />

  <span className="text-sm font-bold text-lime-600">
    ${val.price}
  </span>
</div>

<button className="rounded-lg bg-[#c6ff00]/20 p-2 text-lime-700 transition-all duration-200 hover:scale-110 hover:bg-[#c6ff00] hover:text-black hover:shadow-[0_0_12px_#c6ff00]"
 onClick={()=>setCart((prev)=>[...prev,{...val,quantity:1}])}>
  <ShoppingBag size={18} />
</button>

</div>

    )
  })
}
             
            </div>
          </div>

        </section>

        {/* Services */}
        <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">

          <div className="flex items-center gap-4 rounded-xl border border-gray-600 p-5">
            <Zap className="text-[#c6ff00]" size={22} />
            <div>
              <h3 className="text-sm font-bold">Fast Delivery</h3>
              <p className="text-xs text-gray-500">Same-day on select items</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-gray-600 p-5">
            <ShieldCheck className="text-blue-400" size={22} />
            <div>
              <h3 className="text-sm font-bold">Secure Payments</h3>
              <p className="text-xs text-gray-500">100% encrypted checkout</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-gray-600 p-5">
            <Tag className="text-green-400" size={22} />
            <div>
              <h3 className="text-sm font-bold">Best Prices</h3>
              <p className="text-xs text-gray-500">Price-match guarantee</p>
            </div>
          </div>

        </section>

      </main>

      

    </div>
  );
}

export default React.memo(Home);
