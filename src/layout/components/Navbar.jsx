import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate();

  const [activeLink, setActiveLink] = useState('home')

  const handleLinkClick = (link) => {
    setActiveLink(link)
  }


  const inactive = "text-gray-900 hover:text-black"
  const active = "bg-gray-900 text-white"

  return (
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
        <div className="flex items-center gap-10 ">

          <ul className="hidden md:flex gap-10 text-gray-800 font-medium ">
            <li onClick = {()=> navigate('/')} className="cursor-pointer hover:text-black transition">Home</li>
            <li className="cursor-pointer hover:text-black transition">My Account</li>
            <li className="cursor-pointer hover:text-black transition">For Business</li>
          </ul>

          <button onClick={()=>navigate("/register")} className="bg-gray-800 cursor-pointer hover:bg-black text-white px-6 py-2 rounded-full transition">
            Sign In
          </button>

        </div>

      </div>
    </nav>
  )
}

export default Navbar