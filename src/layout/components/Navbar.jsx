import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
 
const Navbar = () => {
  const navigate = useNavigate();
 
  const [activeLink, setActiveLink] = useState('')
 
  const handleLinkClick = (link) => {
    setActiveLink(link)
   navigate(`/${link}`)
  }
 
  const inactive = "text-gray-900 hover:text-black"
  const active = "bg-gray-900 text-white"
 
  return (
    <>
     <nav className="bg-white shadow-md py-3 w-full">
      {/* Centered container */}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
 
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <img
            src="/Images/icon.png"
            alt="logo"
            className="w-9 h-9 p-1 rounded-full bg-gray-200"
          />
          <h1 className="font-semibold text-xl text-gray-800">Locate360</h1>
        </div>
 
        {/* Navigation Links + Button */}
        <div className="flex items-center gap-10">
          <ul className="hidden md:flex gap-10 text-gray-800 font-medium">
            <li onClick={()=>handleLinkClick('dashboard')}
            className={`cursor-pointer transition rounded-full px-2 py-1 ${activeLink === 'dashboard' ? active : inactive}`}>Home</li>
            <li onClick = {()=>handleLinkClick('account')}
             className={`cursor-pointer transition rounded-full px-2 py-1   ${activeLink === 'account' ? active : inactive}`} >My Account</li>
            <li onClick = {()=>handleLinkClick('bussiness')}
            className={`cursor-pointer transition rounded-full px-2 py-1  ${activeLink === 'bussiness' ? active : inactive}`} >For Business</li>
         </ul>
         <button onClick = {()=>handleLinkClick('register')}
          className={`cursor-pointer font-medium transition rounded-full px-2 py-1  ${activeLink === 'register' ? active : inactive}`}>
            Sign In
          </button>
          </div>
 
      </div>
    </nav>
    </>
   
  )
}
 
export default Navbar
