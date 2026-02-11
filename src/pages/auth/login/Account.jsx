import React, { useEffect, useState } from 'react'
import { userDetailsApi } from './RegisterApi'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowRoundBack } from 'react-icons/io'
import { toast } from 'react-toastify'
import { routePath } from '@/routes/routePath'
import { IoPerson } from "react-icons/io5";



 
export const Account = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    localId: ""
  })
  const navigate=useNavigate()
   const [loading,setLoading]=useState(false)
  useEffect(() => {
    setLoading(true)
         setTimeout(()=>{
    setLoading(false)
 },500)
    userDetailsApi()
      .then((response) => {
         setTimeout(()=>{
    setLoading(false)
 },500)  
        const userData = response?.data?.users?.[0]
        if(!userData)return
        setUser({
          name: userData.displayName||"",
          email: userData.email||"",
          localId: userData.localId ||""
        })

        console.log("Userdata:", userData)
      }).catch((err)=>{
        console.error("User details error:",err?.response?.data?.error.message || err.message)
      })
     
  }, [])
 const handleLogOut=()=>{
    localStorage.clear()
    toast.done("Logout Successfully")   
    navigate(`${routePath.app.dashboard}`)
    navigate(0)
     
  }
  return (
    <>
    
<div className='min-h-screen bg-gray-100 flex items-center justify-center p-4'>
  <div className='bg-white shadow-xl w-full rounded-2xl max-w-md p-6'>
    <p className='cursor-pointer flex items-center gap-1.5 text-lg text-gray-500' onClick={()=>navigate(`${routePath.app.dashboard}`)}><IoMdArrowRoundBack />back</p>
    <div className='flex justify-center'>
       {localStorage.getItem("idToken") ?(
          <div className='h-20 w-20 rounded-full bg-yellow-600 flex items-center justify-center text-3xl text-white font-bold'>
           {user.name.charAt(0).toUpperCase()} 
        </div> ) : (
        <div className='h-20 w-20 rounded-full bg-yellow-600 flex items-center justify-center text-3xl text-white font-bold'>
           <IoPerson className='display : inline-block' />
        </div>)}
    </div>
    <div className='text-center mt-4'>
        <h2 className='text-3xl font-bold text-gray-800'>{user.name.toUpperCase()}</h2>
        <p className='text-gray-500'>{user.email}</p>
    </div>
    <div className='border-t my-5'></div>
   
    <div className='mt-6 flex gap-3'>
    {localStorage.getItem("idToken") ?(
      <button onClick={handleLogOut
        // localStorage.removeItem("idToken");
        // navigate(`${routePath.app.dashboard}`);

      }
      className="w-full cursor-pointer bg-red-500 text-white py-2 rounded-xlhover:bg-red-600 transition">
       Logout
      </button>
      ):(
      <button 
      onClick={() => navigate(`${routePath.auth.loginpage}`)}
      className="w-full cursor-pointer bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition">
      Login
      </button>
    )}
    </div>
  </div>
   <div className={`${loading?"flex":"hidden"} fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-xs`}>
      <div className="h-15 w-15 animate-spin rounded-full border-4 border-white/80 border-t-transparent"></div>
    </div>
</div>
</>
  )
}

