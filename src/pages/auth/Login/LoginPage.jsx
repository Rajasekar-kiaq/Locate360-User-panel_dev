
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Img1 from "@/assets/LoginImage/LoginImage.jpg";
import { useForm } from "react-hook-form";
import { FaApple } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { RxCross2 } from "react-icons/rx";
 import { ToastContainer, toast } from 'react-toastify';
import { HiOutlineMail } from "react-icons/hi";
import { FaPhone } from "react-icons/fa6";
import { RegisterApi } from "./RegisterApi";
const LoginPage = () => {
  const navigate = useNavigate();
   const savedEmailOTP = localStorage.getItem("emailOTP");
  const savedMobileOTP = localStorage.getItem("mobileOTP");
    const[verification,setVerification]=useState(true)
    const[otp,setOtp]=useState(false)
      const [login,setLogin]=useState('login')
    const [loading,setLoading]=useState(false)
   const { register,
    handleSubmit,setValue,
    formState: { errors },}=useForm({
      defaultValues:{
    emailOTP:savedEmailOTP,
    mobileOTP:savedMobileOTP
 } })
  const {
    register:registerReg,
    handleSubmit:handleRegisterSubmit,watch:watchReg,
  
    formState: { errors:regerrors },
    setValue:setValueReg,
  } = useForm({defaultValues:{
      emailId: "",
      phonenumber: "", 
      // email:"",
      // mobile:"",
    // emailOTP:savedEmailOTP,
    // mobileOTP:savedMobileOTP
  }});
  const PhoneNumberValue=watchReg("phonenumber") || ""
    const IndiaCode = PhoneNumberValue.startsWith("+91") || PhoneNumberValue.startsWith("91");
    const phone=PhoneNumberValue.startsWith("0")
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
    const [inputs,setInputs]=useState({
      email:"",name:"",phonenumber:""
    })
  
    const handleInput=(event)=>{
      setInputs({...inputs,[event.target.name]:event.target.value})
    }
    
  const onRegister = (values) => {
    // const UserList=JSON.parse(localStorage.getItem("UserList"))||[]
    //    const updatedList=Array.isArray(UserList)?
    // [...UserList,values] :[values]
    // localStorage.setItem("UserList", JSON.stringify(updatedList));

    if(!otp){
      console.log("first lcick")
  console.log("Rajjjjjjjjjjjj")
console.log(values) 
    setLoading(true)
    const RegOtp = Math.floor(100000 + Math.random() * 900000)
    console.log(RegOtp)
     toast.success("Register otp send Successful");
    setTimeout(()=>{
      
      setOtp(RegOtp)
     toast.success(RegOtp)
     setLoading(false)

     },5000)
      
    setTimeout(()=>{
      setValueReg("enterOtp",RegOtp)
    },10000)
    return
    }

    console.log("second clicked")
      setLoading(true)
      RegisterApi(values).then((response)=>{
        console.log(response)
      }).catch((err)=>{
        console.log(err)
      }).finally(()=>{
        setLoading(false)
      })
    

 
    // setLogin('login')
    // setTimeout(()=>{
    // // const token=localStorage.getItem('token')
    // // const user=localStorage.getItem('UserList')
    // //setLoading(false)
    // reset({
    //   name:"",
    //      emailId: "",
    //    phonenumber: "", 
    // })
    // },1000)
  }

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
        <div className={` basis-[50%] py-3   ${login==='login'?"block":"hidden"} relative sm:px-2 md:px-5 lg:px-15`}>
         <form onSubmit={handleSubmit(onSubmit)} className={`${verification ? "block":"hidden"} space-y-4 `} >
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
              Phone number:
            </label>
            <span className=" absolute top-11   left-6 text-gray-700 "><FaPhone /></span>
            <input
              className=" w-full pl-10 py-2 px-5 bg-gray-50 rounded-4xl outline-0"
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
          <div className="flex justify-center px-2 text-white max-md:px-2 ">
            <button className="mt-5   w-full bg-yellow-700/90 p-2 px-8 rounded-4xl  opacity-80 hover:bg-amber-700 cursor-pointer">
              Submit
            </button>
          </div>
        
        </form>

         <form onSubmit={handleSubmit(Submit)} className={` ${verification ? "hidden":"visible"} `}  >
          <p className="text-xl rounded-4xl border px-2 py-0.5 text-gray-400 border-gray-400   absolute top-2 left-8 text-center  ">
            Locate360
          </p>
          <p className="text-3xl font-bold text-black/70 text-center mb-3 mt-15">
           OTP Verification
          </p>
          <div className="px-5 md:px-2 ">
            <label className="block my-2 text-gray-700 font-semibold" htmlFor="">
               Enter email OTP
            </label>
            <input
              className=" w-full py-2 px-5  bg-gray-50  rounded-4xl outline-0"
              type="text"
              placeholder="Enter your email"
              {...register("emailOTP", { required: "Email OTP required" })}
                />
                {errors.emailOTP && (
              <p className="text-red-500">{errors.emailOTP.message}</p>
            )}
          </div>
          <div className="px-5 md:p-2">
            <label className="block my-2 text-gray-700  font-semibold" htmlFor="">
             Enter mobile OTP
            </label>
            <input
              className=" w-full py-2 px-5 bg-gray-50 rounded-4xl outline-0"
              type="text"
              placeholder="Enter your phone number"
            {...register("mobileOTP", { required: "Mobile OTP required" })}

            />
            {errors.mobileOTP && (
              <p className="text-red-500">{errors.mobileOTP.message}</p>
            )}
          </div>
          <div className="flex justify-center px-2 max-md:px-2">
            <button className="mt-5  w-full bg-amber-700/90 text-white p-2 px-2 rounded-4xl  opacity-80 hover:bg-amber-700 cursor-pointer">
                Verify
            </button>
          </div>
          

        </form>
          
         <div className=" mt-5   text-gray-500  gap-13  ">
          <div className="flex  mt-4 sm:flex-row gap-1 sm:gap-2  text-base items-center justify-center">

              <p className="opacity-50"> have not Registered?</p>
            <button
              type="button"
              onClick={() =>{
                setLogin('register')
              }}
              className="cursor-pointer  opcity-90  rounded-2xl   "
            >
               <span className="border-b-2 border-white/80 hover:text-gray-800">Register</span>
            </button>
          </div>
          
            

          </div>
        </div>
        {/* Register */}
          <div className={`basis-[50%] p-4 sm:p-2 max-[680px]-p-6 relative md:p-1 lg:p-8 ${login==='register'?"visible":"hidden"}   flex items-center justify-center    `}>
             <p className="text-xl rounded-4xl border px-2 py-0.5 text-gray-400 border-gray-400   absolute top-2 left-8 text-center ">
            Locate360
          </p>
              <div className="w-full mx-auto sm:p-4 md:p-4  lg:p-8 rounded-2xl  ">
                <h2 className="text-xl font-serif font-bold text-center text-gray-950 mb-6 sm:text-2xl md:text-3xl lg:text-4xl">
                  Create <span className="text-gray-500">Account</span> 
                </h2>
        
                <form onSubmit={handleRegisterSubmit(onRegister)} className="space-y-5">
                  
                     <div className="relative ">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name:
                    </label>
                    <span className="absolute top-9 text-xl left-4 text-gray-700  "><HiOutlineMail /></span>
                    <input 
                      type="name"
                      name="name"
                      onChange={handleInput}
                      {...registerReg("name",{required:" Enter a UserName ",pattern:{
                            value:/^[A-Za-z\s]+$/,message:"Invalid Email Address"} })}
                      
                      className={`w-full rounded-3xl bg-gray-50 border px-9 py-2 outline-0 focus:ring-2
                         ${ regerrors.emailId ? "border-red-700 focus:ring-red-700/70"
                            : "border-slate-900/10 focus:ring-amber-900"}`}
                      placeholder=" Enter the Username"
                    />
                    {regerrors.name && (
                      <p className="text-red-500 text-xs mt-1">
                       {regerrors.name.message}
                      </p>
                    )}
                  </div>
        

                  <div className="relative ">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Id:
                    </label>
                    <span className="absolute top-9 text-xl left-4 text-gray-700  "><HiOutlineMail /></span>
                    <input 
                      type="email"
                      name="emailId"
                      onChange={handleInput}
                      {...registerReg("emailId",{required:" Enter a valid email address ",pattern:{
                            value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,message:"Invalid Email Address"} })}
                      
                      className={`w-full rounded-3xl bg-gray-50 border px-9 py-2 outline-0 focus:ring-2
                         ${ regerrors.emailId ? "border-red-700 focus:ring-red-700/70"
                            : "border-slate-900/10 focus:ring-amber-900"}`}
                      placeholder=" Enter the Email Address"
                    />
                    {regerrors.emailId && (
                      <p className="text-red-500 text-xs mt-1">
                       {regerrors.emailId.message}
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
                      onChange={handleInput}
                       {...registerReg("phonenumber",{required:"enter the phone number",pattern:{
                            value:/^(?:\+91|91|0|)?\d{10}$/,
                            message:"enter the valid phone number"
                        }})}
                
                      maxLength={IndiaCode ?"13": phone ?"11":"10"}
                      className={`w-full rounded-3xl bg-gray-50 border px-10 py-2 focus:outline-none focus:ring-2 
                        ${regerrors.phonenumber ? "border-red-700 focus:ring-red-700/70"
                            : "border-slate-900/10 focus:ring-amber-900"} `}
                      placeholder="Enter the  Phone Number"
                    />
                    { 
                    (regerrors.phonenumber && (
                      <p className="text-red-500 text-xs mt-1">
                        {regerrors.phonenumber.message}
                      </p>))
                    }  
                  </div>

                           {
                            otp &&( 
                                    <div>
                    <div className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1" name="EnterOTP">
                      Enter OTP
                    </label>
                    <span className=" absolute top-9  left-4 text-gray-700 "> </span>
                    <input
                      type="text"
                      name="enterOtp"
                       {...registerReg("enterOtp",{required:"enter the otp number",pattern:{
                            value:/^(?:\+91|91|0|)?\d{6}$/,
                            message:"enter the valid otp number"
                        }})}
                
                      className={`w-full rounded-3xl bg-gray-50 border px-10 py-2 focus:outline-none focus:ring-2 
                        ${regerrors.enterOtp ? "border-red-700 focus:ring-red-700/70"
                            : "border-slate-900/10 focus:ring-amber-900"} `}
                      placeholder="Enter the  Otp Number"
                    />
                    { 
                    (regerrors.enterOtp && (
                      <p className="text-red-500 text-xs mt-1">
                        {regerrors.enterOtp.message}
                      </p>))
                    }  
                  </div>
                  </div>
                            )
                           }
                  
        
                  <div className="flex gap-4 pt-2">
                  
                    <button
                      type="submit" 
                      disabled={loading}
                      className={`w-full  rounded-2xl py-2 text-white 
                        ${
                          !regerrors.emailId && !regerrors.phonenumber
                            ? "bg-yellow-700/70 hover:bg-gray-800 cursor-pointer transition-all duration-500"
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
                      onClick={() => setLogin('login')}
                      className="cursor-pointer  text-white rounded-lg   "
                    >
                       <span className="border-b-2 border-white/80">Login</span>
                    </button>
                    <div className={`${loading?"flex":"hidden"} fixed flex items-center justify-center bg-white/10 backdrop-blur-xs`}>
      <div className="h-5 w-5 animate-spin rounded-full border-3 border-blue/80 border-t-transparent"></div>
    </div>
        
                  </div>
                  
                </form>
                 
              </div>
            </div>
        
        
        <div className="w-full text-center flex-3 ">
          {/* <p className="text-3xl text-blue-500 font-bold">Locate 360</p> */}
          <img src={Img1} alt="" className="w-full h-full rounded-2xl  " />
        </div>

           <div className="ab absolute top-0 right-2 bg-gray-200  rounded-2xl ">
            <div>
              <p className="m-4 bg-white/80 p-3 cursor-pointer rounded-full"  onClick={()=>navigate("/dashboard")}><RxCross2/></p>
            </div>
            </div>

      </div>
  
    </div>
  );
};

export default LoginPage;
