import React, { useState } from 'react'
import { LuDot,LuShield,LuLock  } from "react-icons/lu";
import { IoIosArrowBack } from "react-icons/io";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { FaCheck } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';



const  PasswordSetting=()=> {
    const [showCurrentPassword,setShowCurrentPassword]=useState(false)
    const [showConfirmPassword,setShowConfirmPassword]=useState(false)
    const [showNewPassword,setShowNewPassword]=useState(false)
    const [currentPassword,setCurrentPassword]=useState('')
    const [password,setPassword]=useState('')
    const [confirmNewPassword,setConfirmNewPassword]=useState('')
    const Navigate=useNavigate()
     const Validations={
        length:password.length >=8,
        upper:/[A-Z]/.test(password),
        lower:/[a-z]/.test(password),
        Number:/\d/.test(password),
        spcharacter:/[\W_]/.test(password)
     }
         
     const handleSubmit=(e)=>{
        e.preventDefault()
        if(!confirmNewPassword){
            return
        }
        if(confirmNewPassword != password){
            console.log("password do not match")
            alert("password do not match")
            return
        }
        setCurrentPassword(password)
        setPassword('')
        setConfirmNewPassword('')
        console.log("Password Successfully Changed")
        // console.log(currentPassword)
        // console.log(password)
     }
     const handleCancel=(e)=>{
        e.preventDefault()
        setPassword('')
        setConfirmNewPassword('')
        
     }
  return (
    <div className=' border-gray-100 bg-gray-100' >
      
        <div className='bg-white shadow-lg py-3 px-20 max-sm:px-3'>
            <button className='flex items-center gap-1' onClick={()=>Navigate("/dashboard")}>
                <span><IoIosArrowBack /></span>
                <span>Back to Dashboard</span>
            </button>
        </div>
       
        <form className='w-[90%] mx-auto mt-5 max-sm:mt-2  rounded-t-xl shadow-t-lg'>
            <div>
                <h2 className='text-3xl max-sm:text-xl font-bold'>Change Password</h2>
            </div>
            <div className='mt-5 max-sm:mt-2 p-4 max-sm:p-2 bg-white  shadow-xl rounded-xl'>
                <div className='flex items-center gap-1 px-2'>
                    <span><LuLock /></span>
                <h4 className='font-bold'>Update Your Password</h4>
                </div>
                <div  className=' font-medium' >
                    <div className='p-2 relative '>
                        <label htmlFor="showCurrentpassword">Current Password *</label>
                    <input type={showCurrentPassword ? "text":"password"} name="currentnewpassword" placeholder='Enter current Password'
                    value={currentPassword} onChange={(e)=>setCurrentPassword(e.target.value)}
                     className='w-full outline-0 border border-gray-200 rounded-xl p-1' />
                        <span className=' absolute right-5 top-10' onClick={()=>setShowCurrentPassword(!showCurrentPassword)}> {showCurrentPassword ? <FaRegEyeSlash/>:<FaRegEye/>}</span>
                    <p className='text-xs font-normal'>Forget your password ?</p>
                    </div>
                    <div className='p-2 relative '>
                        <label htmlFor="newpassword">New Password *</label>
                     <input type={showNewPassword ? "text":"password"} value={password} name="newpassword" placeholder='Enter New Password'
                     className='w-full outline-0 border border-gray-200 rounded-xl p-1'
                     onChange={(e)=>setPassword(e.target.value)}
                     />
                     <span className=' absolute right-5 top-10' onClick={()=>setShowNewPassword(!showNewPassword)}> {showNewPassword ? <FaRegEyeSlash/>:<FaRegEye/>}</span>
                    </div>
                    <div className={`${password.length >= 1?"visible":"hidden"}  mx-auto bg-gray-200 rounded-lg py-3 px-4 mt-5`}>
                            <h4 className='font-medium m-1'>Password Requirements:</h4>
                            <p className={`flex items-center gap-2  ${Validations.length ? "text-green-500":"text-gray-400 opacity-70" }`}>
                                <span>{Validations.length ?<FaCheck/>:<RxCross2/>}</span>
                                <span>At least 8 characters</span>
                            </p>
                            <p className={`flex items-center gap-2  ${Validations.upper ? "text-green-500":"text-gray-400 opacity-70" }`}>
                                <span>{Validations.upper ?<FaCheck/>:<RxCross2/>}</span>
                                <span>Contains uppercase letter</span>
                            </p>
                            <p className={`flex items-center gap-2  ${Validations.lower ? "text-green-500":"text-gray-400 opacity-70" }`}>
                                <span>{Validations.lower ?<FaCheck/>:<RxCross2/>}</span>
                                <span>Contains lowercase letter</span>
                            </p>
                            <p className={`flex items-center gap-2  ${Validations.Number ? "text-green-500":"text-gray-400 opacity-70" }`}>
                                <span>{Validations.Number ?<FaCheck/>:<RxCross2/>}</span>
                                <span>Contains number</span>
                            </p>
                            <p className={`flex items-center gap-2  ${Validations.spcharacter ? "text-green-500":"text-gray-400 opacity-70" }`}>
                                <span>{Validations.spcharacter ?<FaCheck/>:<RxCross2/>}</span>
                                <span>Contains special character</span>
                            </p>

                    </div>
                     <div className='p-2 relative '>
                        <label htmlFor="showConfirmpassword">Confirm New Password *</label>
                    <input type={showConfirmPassword ? "text":"password"} name="showConfirmpassword" placeholder='Confirm New Password '
                     className='w-full outline-0 border border-gray-200 rounded-xl p-1'
                     value={confirmNewPassword}
                     onChange={(e)=>setConfirmNewPassword(e.target.value)} />
                      <span className=' absolute right-5 top-10' onClick={()=>setShowConfirmPassword(!showConfirmPassword)}> {showConfirmPassword ? <FaRegEyeSlash/>:<FaRegEye/>}</span>
                      {confirmNewPassword &&(confirmNewPassword != password)&&(
                        <p className={`text-red-600 text-xs `}>Password do not match</p>)
                      }
                    </div>
                </div>
                
            </div>
            <div className='mt-5 p-3  bg-white shadow-xl px-5 relative rounded-xl'>
                    <div className='flex items-center gap-2'>
                        <span className='text-blue-500'><LuShield /></span>
                        <h4 className='font-bold'>Security Tips</h4>
                    </div>
                    <div className='text-xs mt-1 text-black/50 px-4'>
                        <p className='p-0.5 flex items-center'>
                            <span className='font-bold text-xl'><LuDot /></span>
                            <span>Use a unique password that you don't use elsewhere</span>
                        </p>
                        <p className='p-0.5 flex items-center' >
                            <span className='font-bold text-xl'><LuDot /></span>
                            <span> Avoid using personal information in your password</span>
                        </p>
                        <p className='p-0.5 flex items-center'>
                            <span className='font-bold text-xl'><LuDot /></span>
                            <span>Change your password regularly</span>
                        </p>
                        <p className='p-0.5 flex items-center'>
                            <span className='font-bold text-xl'><LuDot /></span>
                            <span>Enable two-factor authentication for extra security</span>
                        </p>
                    </div>
            </div>
            <div className='flex items-center gap-2 mb-2 rounded-xl  overflow-hidden bg-white mt-4'>
                <button  onClick={handleSubmit}
                className='  flex-1 flex items-center justify-center shadow-lg  gap-2 p-1 text-sm rounded-xl  border border-gray-50 bg-gray-300'>
                    <span> <LuLock /></span>
                    <span>Change Password</span>
                </button>

                <button onClick={handleCancel}
                 className='flex-1 shadow-lg  p-1 text-sm rounded-xl border bg-gray-300  border-gray-100'>Cancel</button>
            </div>
        </form>
        

     
    </div>
  )
}

export default PasswordSetting
