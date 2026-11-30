import React, { useEffect, useContext, useState } from "react";
import axios from "axios";
import { Toaster } from "sileo";
import { context } from "../Context/Context";
import { ShoppingCart, Search } from "lucide-react";
import { useNavigate } from "react-router";

function Shop() {
  let { apiData, setapiData, setCart } = useContext(context);
  let [search, setSearch] = useState("");
  let [debouncsearch, setDebounsearch] = useState("");
  let [selectone, setSelectone] = useState("All Categories");

  let navigate = useNavigate();

  let Data = async () => {
    try {
      let res = await axios("https://fakestoreapi.com/products");
      setapiData(res.data);
    } catch (error) {
      console.log("hi error from ", error);
    }
  };
  let filtered = apiData.filter((val) => {
 const matchcategory = selectone === "All Categories" || val.category.toLowerCase() === selectone.toLowerCase();

 const searchresult = val.title.toLowerCase().includes(debouncsearch.toLowerCase()) ||
 val.category.toLowerCase().includes(debouncsearch.toLowerCase());

 return matchcategory && searchresult 
  });

  localStorage.setItem("product",JSON.stringify(apiData))

  useEffect(() => {

    let timeout = setTimeout(() => {
      setDebounsearch(search);
    }, 700);

    return () => clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    Data();
  }, []);

  return (
    <>
      <Toaster position="center" />

      <div className="min-h-screen bg-[#0d0d0d] px-5 md:px-[60px] py-8">
        <div className="border border-gray-300 rounded-[22px] p-5 flex flex-col lg:flex-row gap-4 mb-8">
          <div className="flex items-center gap-3 flex-1 bg-[#1e1e1e] border border-white/10 rounded-2xl px-5 h-[52px]">
            <Search size={20} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="bg-[#1e1e1e] border border-white/10 text-white rounded-2xl px-5 h-[52px] lg:w-[205px] outline-none"
            onChange={(e) => setSelectone(e.target.value)}
          >
            <option>All Categories</option>
            <option> men's clothing</option>
            <option> Women's clothing</option>
            <option>jewelery</option>
            <option>Electronics</option>
          </select>

          {/* <select className="bg-[#1e1e1e] border border-white/10 text-white rounded-2xl px-5 h-[52px] lg:w-[232px] outline-none">
            <option>Featured</option>
          </select> */}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {filtered.map((val) => (
            <div
              key={val.id}
              className="bg-[#111111] border border-white/10 rounded-[30px] overflow-hidden"
              onClick={() => 
              {
              
                navigate(`/main/single/${val.id}`)
              }}
            >
              <div className="h-[295px] bg-white relative flex items-center justify-center p-7">
                <span className="absolute top-4 left-4 bg-[#666666] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {val.category}
                </span>

                <img
                  src={val.image}
                  alt={val.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-5">
                <p className="text-gray-500 text-sm font-medium mb-3 capitalize">
                  {val.category}
                </p>

                <h2 className="text-white font-semibold text-base leading-6 min-h-[48px] line-clamp-2">
                  {val.title}
                </h2>

                <div className="flex items-center gap-2 mt-3 mb-3">
                  <div className="flex text-[#ffc107] text-lg tracking-[-2px]">
                    {"★".repeat(Math.round(val.rating?.rate || 0))}
                    <span className="text-gray-600">
                      {"★".repeat(5 - Math.round(val.rating?.rate || 0))}
                    </span>
                  </div>

                  <span className="text-gray-600 text-xs">
                    ({val.rating?.count})
                  </span>
                </div>

                <div className="border-t border-gray-300 pt-4 flex items-center justify-between gap-2">
                  <h3 className="text-[#c6ff00] text-[22px] font-bold">
                    ${val.price}
                  </h3>

                  <button
                    className="bg-[#c6ff00] text-black rounded-2xl px-4 py-2.5 flex items-center gap-2 font-semibold text-sm"
                    onClick={(e) =>
                    {
                      e.stopPropagation();
                      setCart((prev) => [...prev, { ...val, quantity: 1 }])
                    }
                    }
                  >
                    <ShoppingCart size={16} />
                    Add
                  </button>
                </div>
              </div>
              </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default React.memo(Shop);
