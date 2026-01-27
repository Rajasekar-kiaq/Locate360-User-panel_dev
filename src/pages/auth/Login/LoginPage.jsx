import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Img1 from "@/assets/LoginImage/LoginImage.jpg";
import { useForm } from "react-hook-form";
import { FaApple } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { RxCross2 } from "react-icons/rx";
 import { ToastContainer, toast } from 'react-toastify';
const LoginPage = () => {
  const navigate = useNavigate();
   const savedEmailOTP = localStorage.getItem("emailOTP");
  const savedMobileOTP = localStorage.getItem("mobileOTP");
    const[verification,setVerification]=useState(true)
  const {
    register,
    handleSubmit,setValue,
    formState: { errors },
  } = useForm({defaultValues:{
    emailOTP:savedEmailOTP,
    mobileOTP:savedMobileOTP
  }});

  const onSubmit = (datas) => {
    const emailOTP = Math.floor(100000 + Math.random() * 900000);
    const mobileOTP = Math.floor(100000 + Math.random() * 900000);
  console.log(emailOTP)

    localStorage.setItem("email", datas.email);
    localStorage.setItem("mobile", datas.mobile);
    localStorage.setItem("emailOTP", emailOTP);
    localStorage.setItem("mobileOTP", mobileOTP);
    toast.success("OTP Successfully Generated")
    setVerification(!verification)
   setValue("emailOTP",emailOTP)
   setValue("mobileOTP",mobileOTP)
    // setTimeout(()=>{
    //    navigate("/verifyotp");
    // },800)
  };
    const Submit = (data) => {
   console.log("submitted")
 
    if (String(data.emailOTP )!== String(savedEmailOTP)) {
      console.log(data.emailOTP)
      return;
    }
 
    if (String(data.mobileOTP )!== String(savedMobileOTP)) {
      console.log(data.mobileOTP)
      alert("Invalid Mobile OTP");
      return;
    }
 
    const fakeJWT = btoa(
      JSON.stringify({
        email: localStorage.getItem("email"),
        mobile: localStorage.getItem("mobile"),
      })
    );
 
    localStorage.setItem("token", fakeJWT);
 
    toast.success("Login Successful");
 
setTimeout(()=>{
    navigate("/dashboard");
},800)
      
    };


  return (
    <div className="flex justify-center w-full   bg-gray-400 min-h-screen">
         <ToastContainer 
        ariaLabel="Custom notification"
        position="top-right"
        autoClose={5000}
        newestOnTop
        closeOnClick={false}
        pauseOnHover
        className="mt-4"/>
      <div className="flex h-130 p-5 relative sm:w-[80%] mx-auto md:w-[80%] lg:w-4xl xl:w-5xl  justify-between  sm:mb-10 mt-15 max-sm:m-5  px-2 rounded-3xl bg-gray-200 shadow-xl ">
         <form onSubmit={handleSubmit(onSubmit)} className={`${verification ? "block":"hidden"}  flex-2 relative  px-10`} >
          <p className="text-xl rounded-4xl border px-2 py-0.5 text-gray-400 border-gray-400   absolute left-8 text-center ">
            Locate360
          </p>
          <p className="text-3xl font-bold text-black/70 text-center mb-3 mt-15">
           User Log In
          </p>
          <div className="px-5 max-md:px-2 ">
            <label className="block my-2 text-gray-400 font-bold" htmlFor="">
              Email
            </label>
            <input
              className=" w-full p-2  bg-gray-50  rounded-4xl outline-0"
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: "email is required" })}
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="px-5 max-md:px-2 ">
            <label className="block my-2 text-gray-400 font-bold" htmlFor="">
              Phone number
            </label>
            <input
              className=" w-full p-2 bg-gray-50 rounded-4xl outline-0"
              type="text"
              placeholder="Enter your phone number"
              {...register("mobile", {
                required: "Mobile number is required",
                minLength: {
                  value: 10,
                  message: "Mobile must be 10 digits",
                },
              })}
            />
            {errors.mobile && (
              <p className="text-red-500">{errors.mobile.message}</p>
            )}
          </div>
          <div className="flex justify-center px-5 max-md:px-2 ">
            <button className="mt-5  w-full bg-amber-400/70 p-2 px-2 rounded-4xl  opacity-80 hover:bg-amber-700 cursor-pointer">
              Submit
            </button>
          </div>
          <div className="flex items-center  px-5 max-md:px-2  gap-2 mt-4">
            <button className="bg-white/90 rounded-2xl cursor-pointer py-2.5 w-full justify-center flex items-center gap-2">
              <span><FaApple /></span>
              <span>Apple</span>
            </button>
             <button className="bg-white/90 cursor-pointer rounded-2xl py-2.5 w-full justify-center flex items-center gap-2">
              <span><FcGoogle /></span>
              <span>Google</span>
            </button>
          </div>
         <div className=" mt-5   text-gray-500 absolute top-100 max-[900px]:top-100  left-8 gap-13  ">
          <div className="flex  mt-4 sm:flex-row gap-1 sm:gap-2  text-base items-center justify-center">

              <p className="opacity-50"> have not Registered?</p>
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="cursor-pointer  opcity-90  rounded-2xl   "
            >
               <span className="border-b-2 border-white/80 hover:text-gray-800">Register</span>
            </button>
          </div>
          
            

          </div>
        </form>
         <form onSubmit={handleSubmit(Submit)} className={` ${verification ? "hidden":"visible"} flex-2 relative  px-10`}  >
          <p className="text-xl rounded-4xl border px-2 py-0.5 text-gray-400 border-gray-400   absolute left-8 text-center  ">
            Locate360
          </p>
          <p className="text-3xl font-bold text-black/70 text-center mb-3 mt-15">
           OTP Verification
          </p>
          <div className="px-5 max-md:px-2 ">
            <label className="block my-2 text-gray-400 font-bold" htmlFor="">
               Enter email OTP
            </label>
            <input
              className=" w-full p-2  bg-gray-50  rounded-4xl outline-0"
              type="text"
              placeholder="Enter your email"
              {...register("emailOTP", { required: "Email OTP required" })}
                />
                {errors.emailOTP && (
              <p className="text-red-500">{errors.emailOTP.message}</p>
            )}
          </div>
          <div className="px-5 max-md:px-2">
            <label className="block my-2 text-gray-400 font-bold" htmlFor="">
             Enter mobile OTP
            </label>
            <input
              className=" w-full p-2 bg-gray-50 rounded-4xl outline-0"
              type="text"
              placeholder="Enter your phone number"
            {...register("mobileOTP", { required: "Mobile OTP required" })}

            />
            {errors.mobileOTP && (
              <p className="text-red-500">{errors.mobileOTP.message}</p>
            )}
          </div>
          <div className="flex justify-center px-5 max-md:px-2">
            <button className="mt-5  w-full bg-amber-400/70 p-2 px-2 rounded-4xl  opacity-80 hover:bg-amber-700 cursor-pointer">
                Verify
            </button>
          </div>
          <div className="flex items-center px-5 gap-2 mt-4">
            <button className="bg-white/90 rounded-2xl cursor-pointer py-2.5 w-full justify-center flex items-center gap-2">
              <span><FaApple /></span>
              <span>Apple</span>
            </button>
             <button className="bg-white/90 cursor-pointer rounded-2xl py-2.5 w-full justify-center flex items-center gap-2">
              <span><FcGoogle /></span>
              <span>Google</span>
            </button>
          </div>
         <div className="  mt-5 items-center  text-gray-500 absolute top-100 max-[900px]:top-100  left-8  ">
          <div className="flex   sm:flex-row gap-1 sm:gap-2  text-base items-center justify-center">

              <p className="opacity-50"> have not Registered?</p>
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="cursor-pointer  opcity-90  rounded-2xl   "
            >
               <span className="border-b-2 border-white/80 hover:text-gray-800">Register</span>
            </button>
          </div>
          </div>

        </form>
        
        
        
        <div className="w-full text-center flex-3 ">
          {/* <p className="text-3xl text-blue-500 font-bold">Locate 360</p> */}
          <img src={Img1} alt="" className="w-full h-full rounded-2xl  " />
        </div>

           <div className="ab absolute top-0 right-5 bg-gray-200  rounded-bl-2xl rounded-tl-lg">
            <div>
              <p className="m-4 bg-white/80 p-3  rounded-full" ><RxCross2/></p>
            </div>
            </div>

      </div>
  \
    </div>
  );
};

export default LoginPage;
