import React from 'react'
import { CiSearch } from "react-icons/ci"
import { CiLocationOn } from "react-icons/ci";
import { FaRegFile } from "react-icons/fa";
import { LuArrowDownUp } from "react-icons/lu";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { TfiMenuAlt } from "react-icons/tfi";
import { CgMenuGridO } from "react-icons/cg";
import { RxCross2 } from "react-icons/rx";
import HeroSection from "./Components/HeroBanner";
import Filters from "./Components/Filter"
import { IoIosMenu } from "react-icons/io";
import AllBuisnessCard from "./Components/AllBuisnessCard"




function Restuarant(){
    return(
         <div className='w-[100%] min-h-screen bg-white-700 px-10'>

            <p className="w-full">
                <div className='ml-35 mt-5 flex gap-5 items-center relative w-full '>
                    <span className='absolute left-7'><CiSearch /></span>
                    <input type="text" 
                    placeholder='what are you looking for?'
                    className='bg-white border text-black border-gray-600 rounded-2xl
                    w-[85%] mx-auto ml-5 pl-8 p-2 ' />

                </div>
            </p>

            

             
               
             

             <div className='flex items-center gap-2 mt-2 '>
                <span className='w-10 h-10 bg-gradient-to-r from-gray-700 
                 to-white rounded-full p-3
                items-center justify-center text-white'><FaRegFile /></span>
                <p className='font-bold text-black text-2xl
                bg-gradient-to-r from-gray-700 to-white text-transparent bg-clip-text'>LocalFind</p>
               
                <p className="w-full">
                <div className='ml mt-5 flex gap-5 items-center relative w-full '>
                    <span className='absolute left'><CiLocationOn /></span>
                    <input type="text" 
                    placeholder='Location'
                    className='bg-white border text-black border-gray-600 rounded-2xl
                    w-[99%] mx-auto -ml-1 pl-6 p-2 ' />

                </div>
            </p>
             </div>


             


             <p className='bg-white ml-30  flex items-center mt-3 p-3 justify-center  mt-2  relative left-10
             rounded-2xl gap-0.5  border  bg-gradient-to-r from-black to-white 
                border-black shadow-2xl text-white font-bold w-[86%]'>
                    <button>
                               <span className='mt-3 font-bold text-2xl'><CiSearch /></span>
                    </button>
               
             </p>

             
            
              
              

              <div className='mt-3'>
                <HeroSection/>
              </div>

             <div className="w-full flex justify-end mt-5 gap-2">
                <p className='flex items-center gap-2 bg-white rounded-2xl
                 py-2 px-3 border border-black shadow'>
                    <span className='ml-2 '><LuArrowDownUp /></span>
                    <p>Most Relevant</p>
                    <span><MdOutlineKeyboardArrowDown /></span>
                </p>
                <p className='flex items-center gap-3 bg-gray-200 rounded-2xl
                 py-2 px-4 border border-black shadow'>
                    <span className='font-bold text-2xl'><CgMenuGridO /></span>
                    <span className='bg-white w-7 h-7 rounded-md'></span>
                </p>
             </div>


             <div className="mt-3 gap-2  inline-flex  items-center py-2 ml-100 bg-gray-200 rounded-full ">
                <p className='ml-3 font-semibold'>Restuarants</p>
                <span className='font-bold px-2'><RxCross2 /></span>
             </div>

                   
                <div>
                    <p className="relative left-310 top-120 w-10 h-10 rounded-full flex items-center
            justify-center bg-gradient-to-r from-gray-700  to-white
             text-white">
                        <IoIosMenu />
                    </p>
                 </div>


             <div className='flex gap-5 -mt-7 '>
                <div className='w-[32%] mt-20'>
               <Filters/>
                </div >
                <div className='w-[65%]'>
              <AllBuisnessCard/>
                </div>
                
             </div>

                
             
         </div>
    )
}
export default Restuarant

