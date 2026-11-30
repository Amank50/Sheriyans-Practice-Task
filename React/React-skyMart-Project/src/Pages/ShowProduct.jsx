
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { NavLink, useParams } from "react-router";
import { context } from "../Context/Context";

function ShowProduct() {
  let [singleData, setSingleData] = useState({});
  let {apiData,setCart}=useContext(context)
  let { id } = useParams();

  let singleprodcut = async () => {
    let res = await axios.get(
      `https://fakestoreapi.com/products/${id}`
    );
    setSingleData(res.data);
  };

  useEffect(() => {
    singleprodcut();
  }, [id]);

  return (
    <div className="min-h-screen bg-[#0d0d0d] px-5 py-6 text-white md:px-8">

      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-xs text-gray-500">
<NavLink to="/main/shop">        <span>← Products</span></NavLink>
        <span>/</span>
        <span>{singleData.category}</span>
        <span>/</span>
        <span className="text-gray-300">{singleData.title}</span>
      </div>

      {/* Main Product Section */}
      <div className="grid gap-10 lg:grid-cols-2">

        {/* Product Image */}
        <div className="flex h-[330px] items-center justify-center rounded-2xl bg-white p-8 md:h-[430px]">
          <img
            src={singleData.image}
            alt={singleData.title}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Product Details */}
        <div>
          <span className="inline-block rounded-full border border-lime-500/30 bg-lime-500/10 px-3 py-1 text-[10px] text-lime-400">
            {singleData.category}
          </span>

          <h1 className="mt-4 text-2xl font-bold md:text-3xl">
            {singleData.title}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="text-yellow-400">★★★★★</span>

            <span className="text-gray-400">
              {singleData.rating?.rate}
            </span>

            <span className="text-xs text-gray-600">
              ({singleData.rating?.count} reviews)
            </span>
          </div>

          <div className="my-4 border-y border-gray-700 py-3">
            <h2 className="text-3xl font-bold text-[#c6ff00]">
              ${singleData.price}
            </h2>
          </div>

          <p className="text-sm leading-6 text-gray-400">
            {singleData.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-4 flex gap-2">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#c6ff00] py-3 text-sm font-semibold text-black hover:bg-lime-300"
            onClick={()=>setCart((prev)=>[...prev,{...singleData,quantity:1}])}>
              🛒 Add to Cart
            </button>

            <button className="rounded-xl border border-gray-700 px-5 text-xl text-gray-400">
              ♡
            </button>
          </div>

          {/* Service Cards */}
          <div className="mt-4 grid grid-cols-3 gap-2">

            <div className="rounded-xl border border-gray-600 p-3 text-center">
              <p className="text-lime-400">♧</p>
              <h4 className="mt-1 text-[10px] font-semibold">
                Free Delivery
              </h4>
              <p className="text-[9px] text-gray-500">
                On orders $50+
              </p>
            </div>

            <div className="rounded-xl border border-gray-600 p-3 text-center">
              <p className="text-lime-400">◉</p>
              <h4 className="mt-1 text-[10px] font-semibold">
                Secure Pay
              </h4>
              <p className="text-[9px] text-gray-500">
                256-bit SSL
              </p>
            </div>

            <div className="rounded-xl border border-gray-600 p-3 text-center">
              <p className="text-lime-400">⟳</p>
              <h4 className="mt-1 text-[10px] font-semibold">
                Easy Returns
              </h4>
              <p className="text-[9px] text-gray-500">
                30-day policy
              </p>
            </div>

          </div>

          {/* Navigation Buttons */}
          <div className="mt-7 grid grid-cols-2 gap-3">
            <button className="rounded-xl border border-gray-700 bg-[#242424] py-3 text-sm">
              ‹ Previous
            </button>

            <button className="rounded-xl bg-[#c6ff00] py-3 text-sm font-semibold text-black">
              Next ›
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-12">
        <h2 className="mb-5 text-xl font-bold">
          Related Products
        </h2>
     
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 mt-12">

        {
  apiData
    .filter((val) => {
      return val.category === singleData.category;
    })
    .map((val) => {
  
      return (
        <div
          key={val.id}
          className="overflow-hidden rounded-2xl border border-gray-800 bg-[#111]"
        >
          <div className="relative flex h-32 items-center justify-center bg-white p-4">
            <span className="absolute left-2 top-2 rounded-full bg-gray-600 px-2 py-1 text-[9px]">
              {val.category}
            </span>

            <img
              src={val.image}
              className="h-full w-full object-contain"
              alt={val.title}
            />
          </div>

          <div className="p-3">
            <p className="text-[9px] text-gray-500">
              {val.category}
            </p>

            <h3 className="mt-2 min-h-8 text-xs font-semibold">
              {val.title}
            </h3>

            <p className="mt-2 text-[10px] text-yellow-400">
              ★★★★★
              <span className="text-gray-500">
                ({val.rating?.count})
              </span>
            </p>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm font-bold text-[#c6ff00]">
                ${val.price}
              </span>

              <button className="rounded-lg bg-[#c6ff00] px-3 py-1.5 text-[10px] text-black" 
              onClick={()=> setCart((prev)=>[...prev,{...val,quantity:1}])}>
                🛒 Add
              </button>
            </div>
          </div>
        </div>
      );
    })
}
        
        </div>
      </section>
    </div>
  );
}

export default ShowProduct;
