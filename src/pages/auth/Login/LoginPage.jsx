import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Img1 from "@/assets/LoginImage/LoginImage.jpg";
import { useForm } from "react-hook-form";
import { FaApple } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { RxCross2 } from "react-icons/rx";

const LoginPage = () => {
  const navigate = useNavigate();
      const savedEmailOTP = localStorage.getItem("emailOTP");
      console.log(savedEmailOTP)
    const savedMobileOTP = localStorage.getItem("mobileOTP");
    console.log(savedMobileOTP)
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
    console.log("clicked")
    const emailOTP = Math.floor(100000 + Math.random() * 900000);
    const mobileOTP = Math.floor(100000 + Math.random() * 900000);
  console.log(emailOTP)
    localStorage.setItem("email", datas.email);
    localStorage.setItem("mobile", datas.mobile);
    localStorage.setItem("emailOTP", emailOTP);
    localStorage.setItem("mobileOTP", mobileOTP);

    setVerification(!verification)
   setValue("emailOTP",emailOTP)
   setValue("mobileOTP",mobileOTP)
    // alert(`Email OTP: ${emailOTP}\nMobile OTP: ${mobileOTP}`);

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

    alert("Login Successful");

    navigate("/dashboard");
  };
  return (
    <div className="flex justify-center  bg-gray-400 min-h-screen">
      <div className="flex h-130 p-5 relative  justify-between w-5xl md:mt-10 pl-2 rounded-3xl bg-gray-200 shadow-xl ">
        
         <form onSubmit={handleSubmit(onSubmit)} className={` ${verification ? "visible":"hidden"} flex-2 relative  px-10`} >
          <p className="text-xl rounded-4xl border px-2 py-0.5 text-gray-400 border-gray-400   absolute left-8 text-center ">
            Locate360
          </p>
          <p className="text-3xl font-bold text-black/70 text-center mb-3 mt-15">
           User Log In
          </p>
          <div className="px-5  ">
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
          <div className="px-5">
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
          <div className="flex justify-center px-5">
            <button className="mt-5  w-full bg-amber-400/70 p-2 px-2 rounded-4xl  opacity-80 hover:bg-amber-700 cursor-pointer">
              Submit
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
         <div className="flex items-center justify-between  text-gray-500 absolute top-110 left-8 gap-13  ">
          <div className="flex  mt-4 sm:flex-row gap-1 sm:gap-2 text-xs sm:text-base items-center justify-center">

              <p className="opacity-50"> have not Registered?</p>
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="cursor-pointer  opcity-90  rounded-2xl   "
            >
               <span className="border-b-2 border-white/80 hover:text-gray-800">Register</span>
            </button>
          </div>
          <div className=" text-sm mt-3">
            <p className="border-b-2 text-gray-400 hover:text-gray-700 cursor-pointer">Terms && Conditions</p>
          </div>
            

          </div>
        </form>
          

         <form onSubmit={handleSubmit(Submit)} className={` ${verification ? "hidden":"visible"} flex-2 relative  px-10`}  >
          <p className="text-xl rounded-4xl border px-2 py-0.5 text-gray-400 border-gray-400   absolute left-8 text-center ">
            Locate360
          </p>
          <p className="text-3xl font-bold text-black/70 text-center mb-3 mt-15">
           OTP Verification
          </p>
          <div className="px-5  ">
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
          <div className="px-5">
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
          <div className="flex justify-center px-5">
            <button className="mt-5  w-full bg-amber-400/70 p-2 px-2 rounded-4xl  opacity-80 hover:bg-amber-700 cursor-pointer"
            type="submit">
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
         <div className="flex items-center justify-between  text-gray-500 absolute top-110 left-8 gap-13  ">
          <div className="flex  mt-4 sm:flex-row gap-1 sm:gap-2 text-xs sm:text-base items-center justify-center">

              <p className="opacity-50"> have not Registered?</p>
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="cursor-pointer  opcity-90  rounded-2xl   "
            >
               <span className="border-b-2 border-white/80 hover:text-gray-800">Register</span>
            </button>
          </div>
          <div className=" text-sm mt-3">
            <p className="border-b-2 text-gray-400 hover:text-gray-700 cursor-pointer">Terms && Conditions</p>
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