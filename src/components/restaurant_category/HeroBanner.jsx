import React from "react";
import  pizza  from "@/assets/restaurant_overview_page/hero_banner/pizza.jpg"
import { PiBuildingOffice } from "react-icons/pi";
import { FaGreaterThan } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const HeroSection=()=> {
  const navigate=useNavigate()
  return (
    <div className="w-full md:640px">
      <div
        className="relative"
       
      >
        <img src={pizza} className="w-full h-60 object-cover"/>
        <div className="">
        <div className="flex gap-3 items-center absolute left-10 top-9 text-white ">
          <p className="opacity-70"
          onClick={()=>navigate("/home")}>Home</p>
          <FaGreaterThan className="opacity-70" />
          <p className="font-semibold opacity-70">Restaurants</p>
        </div>
        <h2 className="text-4xl font-bold absolute left-10 top-17 text-white  ">
          Restaurants
        </h2>
        <div className="absolute left-10 top-30 text-white ">
          
           <p className='flex   items-center gap-2  '>
                 <span className='text-lg'><PiBuildingOffice/></span>
                 <span className='flex-1 flex flex-col '>4 businesses </span> 
               </p>  
            <span className='ml-7'>found</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default HeroSection;