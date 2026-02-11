
import { userDetailsApi } from '@/pages/auth/login/RegisterApi';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import img from "@/assets/signup/signup_logo.png"
const Navbar = () => {
  const navigate = useNavigate();

  const [active, setactive] = useState("Home");

  const data = [
    {
      name: "Home",
      navi: "/",
      active: "active"

    },
    {
      name: "My Account",
      navi: "/account",
      active: "inactive"
    },
    {
      name: "For Business",
      navi: "/comingsoon",
      active: "inactive"
    },
    // {
    //   name: "Sign In",
    //   navi: "/loginpage",
    //   active: "inactive"
    // },
  ]
    const [user, setUser] = useState({
      name: "",
      email: "",
      localId: ""
    })
    const Token=localStorage.getItem("idToken")
    useEffect(() => {
      userDetailsApi()
        .then((response) => {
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
       
    },[Token])

console.log(Token)

  const HandleClick = (item) =>{

    setactive(item.name);
    navigate(item.navi)

  }

  return (
    <>
      <nav className="bg-white shadow-md py-3 w-full">
        {/* Centered container */}
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">

          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <img
              src={img}
              alt="logo"
              className="w-9 h-9 p-1 rounded-full bg-gray-200"
            />
            <h1 className="font-semibold text-xl text-gray-800">Locate360</h1>
          </div>

          {/* Navigation Links + Button */}
          <div className="flex items-center gap-10">
            <ul className="hidden md:flex gap-10 text-gray-800 font-medium">
              {data.map((item) => (
                <li onClick={() => HandleClick(item)} className= {`
                  ${ active == item.name ? "bg-gray-900 p-3 rounded-md text-white" : "hover:bg-gray-800 hover:text-white hover:rounded-md p-3"}
                hover:transition-all hover:scale-105  cursor-pointer transition`}>{item.name}</li>
              ))
              }
            </ul>
             
            <ul className="hidden md:flex gap-10 text-gray-800 font-medium">
              {user?.name.length>0?     <div className='flex justify-center'>
        <div onClick={()=>navigate('/account')} className='h-15 w-15 cursor-pointer rounded-full bg-gray-500 flex items-center justify-center text-3xl text-white font-bold'>
            {user?.name?.charAt(0).toUpperCase()}
        </div>
    </div>:<li onClick={()=>navigate('/loginpage')}  className= {`
                   hover:bg-gray-800 hover:text-white hover:rounded-md p-3
                  cursor-pointer transition`}>Sign In</li>
              }
                
           
            </ul>
          
          </div>
            
        </div>
      </nav>
    </>

  )
}

export default Navbar
