import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const VerifyOTP = () => {
  const [otpEmail, setOtpEmail] = useState();
  const [otpMobile, setOtpMobile] = useState();
  const navigate = useNavigate();

  const handleVerify = () => {
    if (!otpEmail) {
      alert("OTP Email is required");
      return;
    }
    if (!otpMobile) {
      alert("OTP Mobile is required");
      return;
    }

    if (otpEmail === "123456") {
    } else {
      alert("Invalid OTP");
    }

    if (otpMobile === "678910") {
    } else {
      alert("Invalid OTP");
    }

    const user = JSON.parse(localStorage.getItem("loginUser"));
    console.log(user);

    navigate("/dashboard");
  };

  return (
    <div className="mx-30 mt-15 bg-blue-200 p-20 shadow-2xl">
      <div className="">
        <p className="text-2xl font-bold text-blue-500 text-center">OTP Verification</p>
        <label htmlFor="" className="block my-1 font-semibold">
          Enter email OTP
        </label>
        <input
          type="text"
          placeholder="OTP"
          value={otpEmail}
          onChange={(e) => setOtpEmail(e.target.value)}
          className="my-1 w-full p-1 border bg-white border-gray-200 rounded-md"
        />

        <label htmlFor="" className="block my-1 font-semibold">
          Enter mobile OTP
        </label>
        <input
          type="text"
          placeholder="OTP"
          value={otpMobile}
          onChange={(e) => setOtpMobile(e.target.value)}
          className="my-1 w-full p-1 border bg-white border-gray-200 rounded-md"
        />
      </div>

      <button
        onClick={handleVerify}
        className="my-1 bg-blue-400 p-2 rounded-md text-white hover:bg-blue-700"
      >
        Verify
      </button>
    </div>
  );
};

export default VerifyOTP;
