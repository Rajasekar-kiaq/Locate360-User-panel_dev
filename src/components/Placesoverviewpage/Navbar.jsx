import React from 'react'
import { LuBuilding2 } from "react-icons/lu";
import { PiLessThanBold } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <div>
    <div className='flex justify-between p-3'>
    <div className='flex gap-4'>
      <div className='p-1 flex mt-1 shadow-2xl rounded-xl'>

        <PiLessThanBold className='mt-3 w-3 h-3' /><p className='m-1'>Back</p> 
      </div>
        <LuBuilding2 className='mt-3 bg-black text-white w-7 h-7 rounded-md p-1 ' /><p className='mt-3 text-xl font-bold'>Locate 360</p>
    </div>
    <div className='flex'>
      <IoLocationOutline className='m-2 w-5 h-5'/><p className='m-1 md:mr-10'>Mumbai, Maharashtra Edit</p>      
    </div>
    </div>
    </div>
  )
}

export default Navbar