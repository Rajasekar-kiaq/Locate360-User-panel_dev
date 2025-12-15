import React from "react";
import { CiCalendarDate } from "react-icons/ci"
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa"
import { CiStar } from "react-icons/ci"
import { PiMedalLight } from "react-icons/pi"


function PersonalInformation () {
  return (
    <div className="w-[90%] mx-auto rounded-2xl border border-white bg-gray-50
         flex items-center justify-between m-15 px-13 py-3 ">
        
        <div className="flex   gap-23 ">

            <div className="bg-white shadow-2xl border border-gray-100 rounded-2xl px-5 py-5 items-center justify-between">
                
  <div className="flex px-1 gap-25">
    <span className=" flex items-center justify-center w-8 rounded-full bg-blue-300">
      <CiCalendarDate />
    </span>
    <span className="text-3xl text-green-400">
      <FaArrowTrendUp />
    </span>
   </div>
   <div>
    <p className="mt-3 font-bold">5</p>
    <p className="mt-3 text-xs">Total bookings</p>
   </div>
</div>

    <div className="bg-white shadow-2xl border border-gray-100 rounded-2xl px-5 py-5 items-center justify-between">
                
  <div className="flex px-1 gap-25">
    <span className=" flex items-center justify-center  text-red-500 w-8 rounded-full bg-red-200">
     <FaRegHeart />
    </span>
    <span className="text-3xl text-green-400">
      <FaArrowTrendUp />
    </span>
   </div>
   <div>
    <p className="mt-3 font-bold">6</p>
    <p className="mt-3 text-xs">Saved Places</p>
   </div>
</div>

          <div className="bg-white shadow-2xl border border-gray-100 rounded-2xl px-5 py-5 items-center justify-between">
                
  <div className="flex px-1 gap-25">
    <span className=" flex items-center justify-center text-yellow-600 w-8 rounded-full bg-yellow-100">
      <CiStar />
    </span>
    <span className="text-3xl text-green-400">
      <FaArrowTrendUp />
    </span>
   </div>
   <div>
    <p className="mt-3 font-bold">0</p>
    <p className="mt-3 text-xs">Review Writtens</p>
   </div>
</div>

<div className="bg-white shadow-2xl border border-gray-100 rounded-2xl px-5 py-5 items-center justify-between">
                
  <div className="flex px-1 gap-25">
    <span className=" flex items-center justify-center w-8 rounded-full text-purple-900 bg-purple-200">
      <PiMedalLight />
    </span>
    <span className="text-3xl text-green-400">
      <FaArrowTrendUp />
    </span>
   </div>
   <div>
    <p className="mt-3 font-bold">1250</p>
    <p className="mt-3 text-xs">Loyalty Points</p>
   </div>
</div>
        
        </div>
      
    </div>
  );
};

export default PersonalInformation;
