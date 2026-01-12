import React from 'react'
import { LuBuilding2 } from "react-icons/lu";
import { PiLessThanBold } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <div>
    <div className='flex justify-between p-3'>
    <div className='flex'>
        <PiLessThanBold className='m-2 md:ml-10' /><p className='m-1'>Back</p> 
        <LuBuilding2 className='m-2 bg-black text-white w-6 h-6 rounded-md p-1 ' /><p className='m-1 text-xl font-semibold'>Locate 360</p>
    </div>
    <div className='flex'>
      <IoLocationOutline className='m-2 w-5 h-5'/><p className='m-1 md:mr-10'>Mumbai, Maharashtra Edit</p>      
    </div>
    </div>
    </div>
  )
}

export default Navbar