import React, { useState } from 'react'
import { LuDot,LuShield,LuLock  } from "react-icons/lu";
import { IoIosArrowBack } from "react-icons/io";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { FaCheck } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { routePath } from '@/routes/routePath';
import KQ_Button from '@/common/kq_components/KQ_Button';



const  PasswordSetting=()=> {
    const {register,handleSubmit,watch,formState:{errors},reset}=useForm()
    const [showCurrentPassword,setShowCurrentPassword]=useState(false)
    const [showConfirmPassword,setShowConfirmPassword]=useState(false)
    const [showNewPassword,setShowNewPassword]=useState(false)
    const Navigate=useNavigate()
    const password=watch("newPassword") || ""
    const confirmPassword=watch("confirmNewPassword") || ""

     const Validations={
        length:password?.length >=8,
        upper:/[A-Z]/.test(password),
        lower:/[a-z]/.test(password),
        Number:/\d/.test(password),
        spcharacter:/[\W_]/.test(password)
     }
         
     const Submit=(data)=>{
        if(!confirmPassword){
            return
        }
        if(confirmPassword !== password){
            console.log("password do not match")
            alert("password do not match")
            return
        }
       
        //console.log("Password Successfully Changed")

     }
    
  return (
    <div className=' border-gray-100 bg-gray-100' >
      
        <div className='bg-white shadow-lg py-3 px-20 max-sm:px-3'>
            <button className='flex items-center gap-1 cursor-pointer' onClick={()=>Navigate(`${routePath.app.dashboard}`)}>
                <span><IoIosArrowBack /></span>
                <span>Back to Dashboard</span>
            </button>
            {/* <KQ_Button varient={Icons} icon={<IoIosArrowBack />} name={} /> */}
        </div>
       
        <form onSubmit={handleSubmit(Submit)}
         className='w-[90%] mx-auto mt-5 max-sm:mt-2  rounded-t-xl shadow-t-lg'>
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
                    {...register("currentPassword",{required:"Enter the Current Password"})}
                     className='w-full outline-0 border border-gray-200 rounded-xl p-1' />
                        <span className=' absolute right-5 top-10 cursor-pointer' onClick={()=>setShowCurrentPassword(!showCurrentPassword)}> {showCurrentPassword ? <FaRegEyeSlash/>:<FaRegEye/>}</span>
                    <p className='text-xs font-normal'>Forget your password ?</p>
                    </div>
                    <div className='p-2 relative '>
                        <label htmlFor="newpassword">New Password *</label>
                     <input type={showNewPassword ? "text":"password"} name="newpassword" placeholder='Enter New Password'
                     className='w-full outline-0 border border-gray-200 rounded-xl p-1'
                  {...register("newPassword",{required:"Enter the New Password"})}
                     />
                     <span className=' absolute right-5 top-10 cursor-pointer' onClick={()=>setShowNewPassword(!showNewPassword)}> {showNewPassword ? <FaRegEyeSlash/>:<FaRegEye/>}</span>
                    </div>
                    <div className={`${password.length >= 1?"visible":"hidden"}  mx-auto bg-gray-200 rounded-lg py-3 px-4 mt-5`}>
                            <h4 className='font-medium m-1'>Password Requirements:</h4>
                            {[
                            ["At least 8 characters",Validations.length ],
                            ["Contains uppercase letter",Validations.upper],
                            ["Contains lowercase letter",Validations.lower],
                            ["Contains number",Validations.Number],
                            ["Contains special character",Validations.spcharacter]].map(([text,valid])=>{
                                return(
                                    <>
                                <p className={`flex items-center gap-2   ${valid ? "text-green-500":"text-gray-400 opacity-70" }`}>
                                <span className='cursor-pointer'>{valid ?<FaCheck/>:<RxCross2/>}</span>
                                <span>{text}</span>
                            </p>
                                    </>
                                )
                            })}
                            </div>
                     <div className='p-2 relative '>
                        <label htmlFor="showConfirmpassword">Confirm New Password *</label>
                    <input type={showConfirmPassword ? "text":"password"} name="showConfirmpassword" placeholder='Confirm New Password '
                     className='w-full outline-0 border border-gray-200 rounded-xl p-1'
                    {...register("confirmNewPassword",{required:"Enter the Confirm Password"})} />
                      <span className=' absolute right-5 top-10 cursor-pointer' onClick={()=>setShowConfirmPassword(!showConfirmPassword)}> {showConfirmPassword ? <FaRegEyeSlash/>:<FaRegEye/>}</span>
                      {confirmPassword &&(confirmPassword !== password)&&(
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
                    {["Use a unique password that you don't use elsewhere",
                        "Avoid using personal information in your password","Change your password regularly",
                       "Enable two-factor authentication for extra security" ].map((item,i)=>{
                        return(
                            <>
                            <p key={i} className='p-0.5 flex items-center'>
                            <span className='font-bold text-xl'><LuDot /></span>
                            <span>{item}</span>
                        </p>
                            </>
                        )
                       })}
                        
                     
                    </div>
            </div>
            <div className='flex items-center gap-2 mb-2 rounded-xl  overflow-hidden bg-white mt-4'>
                <button  type='submit'
                className='  flex-1 flex items-center cursor-pointer justify-center shadow-lg  gap-2 p-1 text-sm rounded-xl  border border-gray-50 bg-gray-300'>
                    <span> <LuLock /></span>
                    <span>Change Password</span>
                </button>
                {/* <KQ_Button varient={"Icons"} icon={<LuLock />} name={"Change Password"} /> */}

                <button onClick={()=>reset()}
                 className='flex-1 shadow-lg  p-1 text-sm rounded-xl cursor-pointer border bg-gray-300  border-gray-100'>Cancel</button>
            </div>
        </form>
        

     
    </div>
  )
}

export default PasswordSetting

