import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Img1 from "@/assets/LoginImage/Login.jpg";
import { useForm } from "react-hook-form";

const LoginPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const emailOTP = Math.floor(100000 + Math.random() * 900000);
    const mobileOTP = Math.floor(100000 + Math.random() * 900000);

    localStorage.setItem("email", data.email);
    localStorage.setItem("mobile", data.mobile);
    localStorage.setItem("emailOTP", emailOTP);
    localStorage.setItem("mobileOTP", mobileOTP);

    alert(`Email OTP: ${emailOTP}\nMobile OTP: ${mobileOTP}`);

    navigate("/verifyotp");
  };

  return (
    <div className="flex justify-center h-120 ">
      <div className="flex justify-between w-5xl md:mt-10 pl-2 bg-white shadow-xl ">
        <div className="w-full text-center mt-11">
          <p className="text-3xl text-blue-500 font-bold">Locate 360</p>
          <img src={Img1} alt="" className="w-2xs ml-5 lg:ml-23 xl:ml-25" />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-gray-500 w-full md:p-10 p-5"
        >
          <p className="text-3xl font-bold text-white text-center mb-5">
            Log In
          </p>
          <div>
            <label className="block my-2 text-white font-bold" htmlFor="">
              Email
            </label>
            <input
              className="my-2 w-full p-2  bg-gray-50  rounded-md"
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: "email is required" })}
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="block my-2 text-white font-bold" htmlFor="">
              Phone number
            </label>
            <input
              className="my-2 w-full p-2 bg-gray-50 rounded-md"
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
          <div className="flex justify-center">
            <button className="mt-5 bg-blue-400 p-2 px-2 rounded-md text-white hover:bg-blue-700 cursor-pointer">
              Send OTP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
