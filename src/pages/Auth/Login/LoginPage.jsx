import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Img1 from "@/assets/LoginImage/Login.jpg";

const LoginPage = () => {
  const [email, setEmail] = useState();
  const [mobile, setMobile] = useState();

  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!email || !mobile) {
      alert("Email and Mobile are required");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter Valid email");
      return;
    }

    if (mobile.length !== 10) {
      alert("Enter valid 10 digit mobile number");
      return;
    }

    const emailOTP = Math.floor(100000 + Math.random() * 900000);
    const mobileOTP = Math.floor(100000 + Math.random() * 900000);

    localStorage.setItem("email", email);
    localStorage.setItem("mobile", mobile);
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

        <div className="bg-gray-500 w-full md:p-10 p-5">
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
              value={email}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block my-2 text-white font-bold" htmlFor="">
              Phone number
            </label>
            <input
              className="my-2 w-full p-2 bg-gray-50 rounded-md"
              type="text"
              placeholder="Enter your phone number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              className="mt-5 bg-blue-400 p-2 px-2 rounded-md text-white hover:bg-blue-700 cursor-pointer"
            >
              Send OTP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
