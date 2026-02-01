
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate();

  const [active, setactive] = useState("Home");

  const data = [
    {
      name: "Home",
      navi: "/",
      active: "active",
      id:1,

    },
    {
      name: "My Account",
      navi: "profile",
      active: "inactive",
      id:2,
    },
    {
      name: "For Business",
      navi: "/",
      active: "inactive",
      id:3,
    },
    {
      name: "Sign In",
      navi: "/loginpage",
      active: "inactive",
      id:4,
    },
  ]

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
              src="/Images/icon.png"
              alt="logo"
              className="w-9 h-9 p-1 rounded-full bg-gray-200"
            />
            <h1 className="font-semibold text-xl text-gray-800">Locate360</h1>
          </div>

          {/* Navigation Links + Button */}
          <div className="flex items-center gap-10">
            <ul className="hidden md:flex gap-10 text-gray-800 font-medium">
              {data.map((item) => (
                <li key={item.id} onClick={() => HandleClick(item)} className= {`
                  ${ active == item.name ? "bg-gray-900 p-3 rounded-md text-white" : "hover:bg-gray-800 hover:text-white hover:rounded-md p-3"}
                  cursor-pointer transition`}>{item.name}</li>
              ))
              }
            </ul>
          </div>
 
        </div>
      </nav>
    </>

  )
}

export default Navbar
