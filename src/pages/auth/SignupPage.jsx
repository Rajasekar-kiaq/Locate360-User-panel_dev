<<<<<<< HEAD
import React from 'react'

const SignupPage = () => {
  return (
    <div>SignupPage</div>
  )
}

export default SignupPage
=======
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineMail } from "react-icons/hi";
import { FaPhone } from "react-icons/fa6";
import booking from "@/assets/SignUp/signuplogo.png"
import { useForm } from "react-hook-form";

const SignupPage = () => {
  const navigate = useNavigate();
  const {register,reset,handleSubmit,watch,formState:{errors}}=useForm({
    defaultValues:{
        emailId: "",
      phonenumber: "", 
    }
  })
   const [loading,setLoading]=useState(false)
 const PhoneNumberValue=watch("phonenumber") || ""
const IndiaCode = PhoneNumberValue.startsWith("+91") || PhoneNumberValue.startsWith("91");
const phone=PhoneNumberValue.startsWith("0")
  const Submit = (data) => {
    const UserList=JSON.parse(localStorage.getItem("UserList"))||[]
       const updatedList=Array.isArray(UserList)?
    [...UserList,data] :[data]
    localStorage.setItem("UserList", JSON.stringify(updatedList));

    setLoading(true)
    setTimeout(()=>{
    const token=localStorage.getItem('token')
    const user=localStorage.getItem('UserList')
    // console.log(user)
    // console.log(token)
    setLoading(false)
    reset({
         emailId: "",
       phonenumber: "", 
    })
    navigate("/dashboard");
    },1000)
   
  };

  return (
    <div>

   
  <div className="max-h-full     bg-linear-to-br p-12 from-slate-50 via-indigo-50 to-slate-100   ">
  
   <div className="lg:w-[85%] md:w-[95%] rounded-xl   relative  mx-auto grid min-[680px]:grid-cols-2   min-[800px]:px-10 bg-white/70 py-11    ">
    <div className=" flex bg-linear-to-br md:p-8 max-md:p-4 from-indigo-900 via-indigo-800 to-slate-900 shadow-2xl shadow-indigo-900/40 ">
          <div className="w-full mx-auto sm:p-4 md:p-6  lg:p-8 rounded-2xl">
           <h1 className="text-center text-white font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl ">
           Locate<span className="text-amber-300 px-2">360</span>
          </h1>
          <img  src={booking} className="pt-4 mx-auto w-40 sm:w-56 md:w-72  sm:flex sm:items-center justify-center transition-transform duration-300 hover:scale-105" alt="" />
          <p className="lg:text-2xl md:text-xl sm:text-2xl text-white/50 text-center font-serif  pt-2 leading-relaxed">
          One click. One booking. Endless memories ahead.</p>
    
  <p
    className="grid  place-items-center gap-2
               border-b border-white/60
               w-[40%] mx-auto
               text-lg text-white/40
               transition-all duration-300
               hover:text-white hover:border-white"
    onClick={() => navigate('/')}
  >
    See More 
  </p>

          </div>
    </div>
   
    <div className="bg-slate-300 p-4 sm:p-2 max-[680px]-p-6 md:p-1 lg:p-8   flex items-center justify-center shadow-2xl shadow-amber-800/40  ">
      <div className="w-full mx-auto sm:p-4 md:p-6  lg:p-8 rounded-2xl  ">
        <h2 className="text-xl font-serif font-bold text-center text-blue-950 mb-6 sm:text-2xl md:text-3xl lg:text-4xl">
          Create <span className="text-blue-800">Account</span> 
        </h2>

        <form onSubmit={handleSubmit(Submit)} className="space-y-5">
          
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Id:
            </label>
            <span className="absolute top-9 text-xl left-4 text-gray-700  "><HiOutlineMail /></span>
            <input 
              type="email"
              name="emailId"
              {...register("emailId",{required:" Enter a valid email address ",pattern:{
                    value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,message:"Invalid Email Address"} })}
              
              className={`w-full rounded-lg border px-9 py-2 outline-0 focus:ring-2
                 ${ errors.emailId ? "border-red-700 focus:ring-red-700/70"
                    : "border-slate-900/10 focus:ring-blue-900"}`}
              placeholder=" Enter the Email Address"
            />
            {errors.emailId && (
              <p className="text-red-500 text-xs mt-1">
               {errors.emailId.message}
              </p>
            )}
          </div>

         
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1" name="phonenumber">
              Phone Number:
            </label>
            <span className=" absolute top-9  left-4 text-gray-700 "><FaPhone /></span>
            <input
              type="text"
              name="phonenumber"
               {...register("phonenumber",{required:"enter the phone number",pattern:{
                    value:/^(?:\+91|91|0|)?\d{10}$/,
                    message:"enter the valid phone number"
                }})}
        
              maxLength={IndiaCode ?"13": phone ?"11":"10"}
              className={`w-full rounded-lg border px-10 py-2 focus:outline-none focus:ring-2 
                ${errors.phonenumber ? "border-red-700 focus:ring-red-700/70"
                    : "border-slate-900/10 focus:ring-blue-900"} `}
              placeholder="Enter the  Phone Number"
            />
            { 
            (errors.phonenumber && (
              <p className="text-red-500 text-xs mt-1">
                {errors.phonenumber.message}
              </p>))
            }  
          </div>

          <div className="flex gap-4 pt-2">
          
            <button
              type="submit" 
              
              className={`w-full  rounded-lg py-2 text-white 
                ${
                  !errors.emailId && !errors.phonenumber
                    ? "bg-blue-700 hover:bg-gray-800 cursor-pointer transition-all duration-500"
                    : "bg-gray-900 cursor-not-allowed"
                }`}
            >
             Register
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm sm:text-base items-center justify-center">
            <p className="opacity-50">Already have an Account?</p>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="cursor-pointer  text-white rounded-lg   "
            >
               <span className="border-b-2 border-white/80">Login</span>
            </button>
            

          </div>
        </form>
      </div>
    </div>
  </div>
    

  </div>
     <div className={`${loading?"flex":"hidden"} fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-xs`}>
      <div className="h-15 w-15 animate-spin rounded-full border-4 border-white/80 border-t-transparent"></div>
    </div>
      </div>
  );
};

export default SignupPage;
>>>>>>> 20b88eb8973951fc19d2fbaaf9275fe683ef6e46
