import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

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

    localStorage.setItem(
      "loginUser", JSON.stringify({email, mobile})
    );

    navigate("/verifyotp");
  };

  return (
    <div className="mx-30 mt-15 shadow-2xl">
      <div className="bg-blue-200 p-20">
        <p className="text-3xl font-bold text-blue-500 text-center">Log In</p>
        <div>
          <label className="block my-1 font-semibold" htmlFor="">
            Email
          </label>
          <input
            className="my-1 w-full p-1 border bg-white border-gray-200 rounded-md"
            type="email"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block my-1 font-semibold" htmlFor="">
            Phone number
          </label>
          <input
            className="my-1 w-full p-1 border bg-white border-gray-200 rounded-md"
            type="text"
            placeholder="Enter your phone number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />
        </div>
        <button
          onClick={handleSubmit}
          className="my-1 bg-blue-400 p-1 rounded-md text-white hover:bg-blue-700"
        >
          Send OTP
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
