import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Img2 from "@/assets/LoginImage/Login.jpg";

const VerifyOTP = () => {
  const [otpEmail, setOtpEmail] = useState();
  const [otpMobile, setOtpMobile] = useState();
  const navigate = useNavigate();

  const handleVerify = () => {
    const savedEmailOTP = localStorage.getItem("emailOTP");
    const savedMobileOTP = localStorage.getItem("mobileOTP");

    if (!otpEmail || !otpMobile) {
      alert("Both OTPs are required");
      return;
    }

    if (otpEmail !== savedEmailOTP) {
      alert("Invalid Email OTP");
      return;
    }

    if (otpMobile !== savedMobileOTP) {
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
    <div className="">
      <div className="flex justify-center h-120">
        <div className="flex justify-between w-5xl md:mt-10 pl-2 bg-white shadow-xl">
          <div className="w-full text-center mt-11">
            <p className="text-3xl text-blue-500 font-bold">Locate 360</p>
            <img src={Img2} alt="" className="w-2xs ml-5 lg:ml-23 xl:ml-25" />
          </div>

          <div className="bg-gray-500 w-full md:p-10 p-5">
            <p className="text-3xl font-bold text-white text-center mb-5">
              OTP Verification
            </p>

            <label htmlFor="" className="block my-2 text-white font-bold">
              Enter email OTP
            </label>
            <input
              type="text"
              placeholder=" Email OTP"
              value={otpEmail}
              onChange={(e) => setOtpEmail(e.target.value)}
              className="my-2 w-full p-2 bg-gray-50  rounded-md"
            />

            <label htmlFor="" className="block my-2 text-white font-bold">
              Enter mobile OTP
            </label>
            <input
              type="text"
              placeholder=" Mobile OTP"
              value={otpMobile}
              onChange={(e) => setOtpMobile(e.target.value)}
              className="my-2 w-full p-2  bg-gray-50 rounded-md"
            />
            <div className="flex justify-center">
              <button
                onClick={handleVerify}
                className="my-2 bg-blue-400 p-2 px-4 rounded-md text-white hover:bg-blue-700 cursor-pointer"
              >
                Verify
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
