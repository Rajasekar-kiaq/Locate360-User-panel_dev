import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Img1 from "@/assets/LoginImage/LoginImage.jpg";
import { useForm } from "react-hook-form";
import { FaRegUser } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
 import { ToastContainer, toast } from 'react-toastify';
import { HiOutlineMail } from "react-icons/hi";
import { RegisterApi } from "./RegisterApi";
import { TbLockPassword } from "react-icons/tb";
import { LoginApi } from "./RegisterApi";
const LoginPage = () => {
  const navigate = useNavigate();
    const[otp,setOtp]=useState(false)
     
    const [loading,setLoading]=useState(false)
   const { register,
    handleSubmit,setValue,
    formState: { errors },}=useForm()
    const [inputs,setInputs]=useState({
      email:"",name:"",password:""
    })
  
    const handleInput=(event)=>{
      setInputs({...inputs,[event.target.name]:event.target.value})
    }
 
    const onSubmit = (values) => {
    setLoading(true)
    setTimeout(()=>{
      setLoading(false)
    },500)
    LoginApi(values).then((response)=>{
      console.log(response)
      localStorage.setItem("idToken",response.data.idToken)
    }).catch((err)=>{
        console.log(err)
      }).finally(()=>{
        setLoading(false)
      })
  };

  return (
    <div className="flex justify-center w-full relative   bg-gray-400 min-h-screen">
         <ToastContainer 
        ariaLabel="Custom notification"
        position="top-right"
        autoClose={5000}
        newestOnTop
        closeOnClick={false}
        pauseOnHover
        className="mt-4"/>
      <div className="flex h-130 p-5 relative sm:w-[80%] mx-auto md:w-[80%] lg:w-4xl xl:w-5xl  justify-between  sm:mb-10 mt-15 max-sm:m-5  px-2 rounded-3xl bg-gray-200 shadow-xl ">
       {/* Login */}
        <div className={` basis-[50%] py-3    relative sm:px-2 md:px-5 lg:px-15`}>
         <form onSubmit={handleSubmit(onSubmit)} className={`space-y-4 `} >
          <p className="text-xl rounded-4xl border px-2 py-0.5 text-gray-400 border-gray-400   absolute top-2 left-8 text-center ">
            Locate360
          </p>
          <p className="text-4xl font-bold text-black/70 text-center mb-3 mt-15">
           User <span className="text-gray-500">LogIn</span>
          </p>
          <div className=" px-5 md:px-2 relative ">
            <label className="block my-2 text-gray-700 font-semibold" htmlFor="">
              Email Id:
            </label>
            <span className="absolute text-xl  top-10.5   left-6 text-gray-700  "><HiOutlineMail /></span>
                
            <input
              className=" w-full p-2 pl-10 px-5  bg-gray-50  rounded-4xl outline-0"
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: "email is required" })}
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="px-5 md:px-2 relative ">
            <label className="block my-2 text-gray-700 font-semibold" htmlFor="">
              Password:
            </label>
            <span className=" absolute top-11   left-6 text-gray-700 "><TbLockPassword  className="text-xl"/></span>
            <input
              className=" w-full pl-10 py-2 px-5 bg-gray-50 rounded-4xl outline-0"
              type="text"
              placeholder="Enter your password"
              {...register("password", {
                required: "password is required",
                minLength: {
                 value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&#])[A-Za-z\d@$!%?&#]{8}$/,
                  message: "Password must be 8 digits",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>
          <div className="flex justify-center px-2 text-white max-md:px-2 ">
            <button className="mt-5   w-full bg-yellow-700/90 p-2 px-8 rounded-4xl  opacity-80 hover:bg-amber-700 cursor-pointer">
              Submit
            </button>
          </div>
        
        </form>  
         <div className=" mt-5   text-gray-500  gap-13  ">
          <div className="flex  mt-4 sm:flex-row gap-1 sm:gap-2  text-base items-center justify-center">

              <p className="opacity-50"> have not Registered?</p>
            <button
              type="button"
              onClick={() =>{
                navigate('/register')
              }}
              className="cursor-pointer  opcity-90  rounded-2xl   "
            >
               <span className="border-b-2 border-white/80 hover:text-gray-800">Register</span>
            </button>
          </div>
          
            

          </div>
        </div>
        {/* Register */}
        
        <div className="w-full text-center flex-3 ">
          {/* <p className="text-3xl text-blue-500 font-bold">Locate 360</p> */}
          <img src={Img1} alt="" className="w-full h-full rounded-2xl  " />
        </div>

           <div className="ab absolute top-0 right-2 bg-gray-200  rounded-2xl ">
            <div>
              <p className="m-4 bg-white/80 p-3 cursor-pointer rounded-full"  onClick={()=>navigate("/dashboard")}><RxCross2/></p>
            </div>
            </div>
    <div className={`${loading?"flex":"hidden"} fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-xs`}>
      <div className="h-15 w-15 animate-spin rounded-full border-4 border-white/80 border-t-transparent"></div>
    </div>
      </div>
       
    
    </div>
  );
};

export default LoginPage;