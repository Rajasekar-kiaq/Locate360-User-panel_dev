import React from 'react';
import { GiMedalSkull } from "react-icons/gi";
import { BiSolidMedal } from "react-icons/bi";
import { GoVerified } from "react-icons/go"
import { FaRegEdit } from "react-icons/fa"

function EditProfile() {
  return (
    <div className="w-full  bg-white mt-3 rounded"> 

      <div className='w-full bg-gradient-to-r from-black via-gray-800 to-gray-300
      text-white rounded py-10 px-6  flex items-center'>

        

        <div className="w-20 h-20 border-4 border-white rounded-full
      flex items-center justify-center text-2xl font-bold mr-4">
          JD
        </div>

        <div className='flex flex-col relative'>
              <h1 className='text-4xl font-semibold'>
            Welcome back, John <br /> Doe!
          </h1>

          <div className='text-sm text-gray-200  absolute mt-11'>
            johndoe@gmail.com</div>
                   

          <div className="flex items-center gap-3 absolute mt-17">
            <div className="bg-white/20 border border-white px-2 py-1 
          rounded flex items-center">
              <BiSolidMedal size={18} /></div>

            <div className="bg-white/20 border border-white px-3 py-1 
          rounded flex items-center gap-2 text-xs">
              <GiMedalSkull size={16} />
              Gold Member  </div>
          </div>
        </div>

        <p className='flex items-center gap-2 rounded bg-white/20 border border-white w-fit
            px-2  mb-12 relative top-0 left-40 '>
          <span className='flex'><GoVerified /></span>
          <span className='text-xs'>Verified</span>
        </p>

        <div className='flex items-center gap-4'>
          <div className='w-10 h-10 rounded-full border-2 border-white
        flex items-center justify-center bg-white text-black relative left-150 '><FaRegEdit /></div>

          <div className='flex items-center relative left-145 rounded-full border border-black
     text-white bg-gradient-to-r from-black/75 via-gray-800 to-gray-300
    text-white px-3 bg-black-500  gap-2 m-2' >
            <span><FaRegEdit /></span>
            <button>
            <span className='font-medium'> Edit Profile</span>
                 
            </button>
          </div>

        </div>

      </div>
    </div>
  )
}


export default EditProfile;
