import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineMail } from "react-icons/hi";
import { FaPhone } from "react-icons/fa6";
import booking from "@/assets/SignUp/signuplogo.png"

const SignupPage = () => {
  const navigate = useNavigate();

  const [input, setInput] = useState({
    emailId: "",
    mobileNumber: "",
  });
  const [loading,setLoading]=useState(false)

  const emailRegex =/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const mobilRegex=/^(?:\+91|91|0|)?\d{10}$/

  const validations = {
    emailValid: emailRegex.test(input.emailId),
    mobileValid: mobilRegex.test(input.mobileNumber),
  };
const IndiaCode = input.mobileNumber.startsWith("+91") || input.mobileNumber.startsWith("91");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };
  const [error,setError]=useState(false)

 

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(true)
     if(!validations.mobileValid ||!validations.emailValid){
       return;
     }
     
    localStorage.setItem("input", JSON.stringify(input));
    setLoading(true)
    setTimeout(()=>{
      const token=localStorage.getItem('token')
    const user=localStorage.getItem('input')
    console.log(user)
    console.log(token)
    setLoading(false)
    setInput("")
    navigate("/dashboard");
    },1000)
   
  };

  return (
    <div>

   
  <div className="max-h-screen max-w-full overflow-hidden mx-auto bg-gradient-to-br from-slate-50 via-indigo-50 to-slate-100   ">
  
   <div className="w-[80%] rounded-xl   relative  mx-auto grid grid-cols-2 min-[800px]:px-10 bg-white/70 py-11    ">
    <div className=" flex bg-linear-to-br md:p-8 max-md:p-4 from-indigo-900 via-indigo-800 to-slate-900 shadow-2xl shadow-indigo-900/40 ">
          <div>
           <h1 className="text-center text-white font-bold lg:text-5xl max-lg:text-4xl max-md:text-3xl">
           Locate<span className="text-amber-300 px-2">360</span>
          </h1>
          <img  src={booking} className="pt-4 transition-transform duration-300 hover:scale-105" alt="" />
          <p className="lg:text-2xl md:text-xl text-white/50 text-center font-serif  pt-2 leading-relaxed">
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
   
    <div className="bg-slate-300 md:p-4  max-md:p-2 flex items-center justify-center shadow-2xl shadow-amber-800/40  ">
      <div className="w-full mx-auto  p-8  rounded-2xl  ">
        <h2 className="text-4xl font-serif font-bold text-center text-blue-950 mb-6 max-sm:text-xl">
          Create <span className="text-blue-800">Account</span> 
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Id:
            </label>
            <span className="absolute top-9 text-xl left-4 text-gray-700  "><HiOutlineMail /></span>
            <input 
              type="email"
              name="emailId"
              value={input.emailId}
              onChange={handleChange}
              className={`w-full rounded-lg border px-9 py-2 outline-0 focus:ring-2
                ${
                  input.emailId && !validations.emailValid
                    ? "border-red-700 focus:ring-red-700/70"
                    : "border-slate-900/10 focus:ring-blue-900"
                }`}
              placeholder=" Enter the Email Address"
            />
            {error &&input.emailId && !validations.emailValid && (
              <p className="text-red-500 text-xs mt-1">
                Enter a valid email address 
              </p>
            )}
          </div>

         
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number:
            </label>
            <span className=" absolute top-9  left-4 text-gray-700 "><FaPhone /></span>
            <input
              type="text"
              name="mobileNumber"
              value={input.mobileNumber}
              onChange={handleChange}
              maxLength={IndiaCode ?"13":"10"}
              className={`w-full rounded-lg border px-10 py-2 focus:outline-none focus:ring-2
                ${
                  input.mobileNumber && !validations.mobileValid
                     ? "border-red-500 focus:ring-red-700/70"
                    : "border-slate-900/10 focus:ring-blue-900"
                }`}
              placeholder="Enter the  Phone Number"
            />
            { input.mobileNumber.length <=9 ?
              (error && input.mobileNumber && !validations.mobileValid && (
              <p className="text-red-500 text-xs mt-1">
                Fill the 10-digit mobile number 
              </p>)):
               (error && input.mobileNumber && !validations.mobileValid && (
              <p className="text-red-500 text-xs mt-1">
                Enter a valid 10-digit mobile number 
              </p>))
            }
           
          </div>

         
          <div className="flex gap-4 pt-2">
          

            <button
              type="submit" 
              className={`w-full  rounded-lg py-2 text-white 
                ${
                  validations.emailValid && validations.mobileValid 
                    ? "bg-blue-900 hover:bg-gray-800 cursor-pointer transition-all duration-500"
                    : "bg-gray-900 cursor-not-allowed"
                }`}
            >
             Register
            </button>
          </div>
          <div className="min-[940px]:flex gap-4   items-center justify-center">
            <p className="opacity-50">Already have an Account?</p>
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="cursor-pointer  max-[940px]:ml-18  text-white rounded-lg   "
            >
               <span className="border-b-2 border-white/80">Login</span>
            </button>
            

          </div>
        </form>
      </div>
    </div>
  </div>
    

  </div>
     <div className={`${loading?"visible":"hidden"} fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-xs`}>
      <div className="h-15 w-15 animate-spin rounded-full border-4 border-white/80 border-t-transparent"></div>
    </div>
      </div>
  );
};

export default SignupPage;