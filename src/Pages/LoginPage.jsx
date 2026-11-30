
import React, { useContext, useState } from "react";
import {useForm} from 'react-hook-form'
import {
  Zap,
  Mail,
  Lock,
  Eye,
  ArrowRight,
} from "lucide-react";
import { context } from "../Context/Context";
import { useNavigate } from "react-router";

function LoginPage() {
  let navigate = useNavigate()
    let {registerUser, setLoginuser}=useContext(context)
    let {register,handleSubmit,reset ,formState:{errors}}=useForm()



    let loginsubmit =(data)=>{
    console.log(data)
        let login = registerUser.find((val)=>{
            return (
                val.email === data.email &&
                val.password === data.password
              );
        })


if(!login){
    alert("Invalid User")
    return
}

 setLoginuser(login)
 localStorage.setItem('loginUser',JSON.stringify(login))

 navigate('/main',{ replace: true })
    }

  

   
  return (
  
<div className="min-h-screen bg-[#0d0d0d] text-white flex flex-col lg:flex-row">

{/* LEFT SECTION */}
<div className="w-full lg:w-1/2 min-h-[280px] lg:min-h-screen border-b lg:border-b-0 lg:border-r border-white/10 px-6 sm:px-10 lg:px-12 xl:px-16 py-6 sm:py-8 flex flex-col justify-between relative overflow-hidden">

  <div className="absolute w-[300px] h-[300px] bg-[#c6ff00]/10 blur-[110px] rounded-full -left-40 top-40"></div>

  {/* LOGO */}
  <div className="relative z-10 flex items-center gap-2">
    <div className="w-9 h-9 bg-[#c6ff00] rounded-lg flex items-center justify-center">
      <Zap size={20} className="text-black fill-black" />
    </div>

    <h1 className="text-xl font-bold tracking-tight">
      Sky<span className="text-[#c6ff00]">Mart</span>
    </h1>
  </div>

  {/* CONTENT */}
  <div className="relative z-10 my-9 lg:my-0">

    <p className="text-[#c6ff00] font-semibold tracking-widest text-xs mb-4">
      WELCOME BACK
    </p>

    <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-bold leading-[1.15]">
      Shop the future.
      <br />
      <span className="text-[#c6ff00]">Today.</span>
    </h2>

    <p className="text-gray-500 text-xs sm:text-sm leading-6 mt-5 max-w-sm">
      Thousands of products, lightning-fast delivery, and
      prices that make your wallet happy.
    </p>

    {/* STATS */}
    <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-7 max-w-md">

      <div className="border border-white/10 rounded-xl p-3 text-center">
        <h3 className="text-[#c6ff00] text-lg font-bold">20K+</h3>
        <p className="text-gray-500 text-[10px] sm:text-xs mt-1">Products</p>
      </div>

      <div className="border border-white/10 rounded-xl p-3 text-center">
        <h3 className="text-[#c6ff00] text-lg font-bold">50K+</h3>
        <p className="text-gray-500 text-[10px] sm:text-xs mt-1">Users</p>
      </div>

      <div className="border border-white/10 rounded-xl p-3 text-center">
        <h3 className="text-[#c6ff00] text-lg font-bold">4.9★</h3>
        <p className="text-gray-500 text-[10px] sm:text-xs mt-1">Rating</p>
      </div>

    </div>
  </div>

  <p className="relative z-10 text-gray-600 text-[10px] hidden lg:block">
    © 2026 SkyMart. All rights reserved.
  </p>
</div>

{/* RIGHT SECTION */}
<div className="w-full lg:w-1/2 min-h-[500px] lg:min-h-screen flex items-center justify-center px-5 sm:px-8 lg:px-10 py-10">

  <div className="w-full max-w-[400px] border border-white/10 rounded-2xl sm:rounded-[25px] p-6 sm:p-8 bg-[#111111]">

    <h2 className="text-2xl sm:text-[26px] font-bold mb-2">
      Sign in
    </h2>

    <p className="text-gray-500 text-xs sm:text-sm mb-7">
      Enter your credentials to continue
    </p>

    {/* FORM */}
    <form className="space-y-4" onSubmit={handleSubmit(loginsubmit)}>

      {/* EMAIL */}
      <div>
        <div className="h-[48px] flex items-center gap-3 px-4 rounded-xl bg-[#1e1e1e] border border-white/10 focus-within:border-[#c6ff00]">

          <Mail size={17} className="text-gray-500" />

          <input
            {...register("email", {
              required: "Email required"
            })}
            type="email"
            placeholder="Email address"
            className="w-full bg-transparent outline-none text-white placeholder:text-gray-500 text-xs sm:text-sm"
          />

        </div>

        {errors.email && (
          <p className="text-red-500 text-xs mt-2">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* PASSWORD */}
      <div>
        <div className="h-[48px] flex items-center gap-3 px-4 rounded-xl bg-[#1e1e1e] border border-white/10 focus-within:border-[#c6ff00]">

          <Lock size={17} className="text-gray-500" />

          <input
            {...register("password", {
              required: "Password required"
            })}
            type="password"
            placeholder="Password"
            className="w-full bg-transparent outline-none text-white placeholder:text-gray-500 text-xs sm:text-sm"
          />

          <Eye size={17} className="text-gray-500" />

        </div>

        {errors.password && (
          <p className="text-red-500 text-xs mt-2">
            {errors.password.message}
          </p>
        )}
      </div>

      {/* SIGN IN BUTTON */}
      <button
        type="submit"
        className="w-full h-[48px] bg-[#c6ff00] hover:bg-[#b4e900] text-black font-semibold text-sm rounded-xl flex items-center justify-center gap-3 transition-all"
      >
        Sign in
        <ArrowRight size={18} />
      </button>

    </form>

    {/* CREATE ACCOUNT */}
    <p className="text-center text-gray-500 text-xs sm:text-sm mt-6">
      Don't have an account?{" "}
      <span className="text-[#c6ff00] font-semibold cursor-pointer hover:underline" 
      onClick={()=>navigate('/register')}>
        Create one
      </span>
    </p>

    <p className="text-center text-gray-600 text-[10px] mt-7">
      © 2026 SkyMart. All rights reserved.
    </p>

  </div>
</div>
</div>

  );
}

export default  LoginPage;
