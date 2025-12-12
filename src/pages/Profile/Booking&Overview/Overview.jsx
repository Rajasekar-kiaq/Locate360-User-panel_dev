import React from "react";
import { FaFileAlt } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import { IoMdLogOut } from "react-icons/io";
import Profile from "./components/Profile"
import Dashboard from "./components/Dashboard"
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaFile } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { RiStarSLine } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosArrowForward } from "react-icons/io"
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { CiStar } from "react-icons/ci"
import { MdOutlineVerifiedUser } from "react-icons/md";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoIosMenu } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { IoIosGift } from "react-icons/io";
import Salon from "../../../../public/Booking&Overview/salon.jpg"

function Overview(){
    return(
        <div className="w-[100%]  min-h-screen bg-white pb-10">

            <div className="bg-white flex items-center justify-between">
                <div className="gap-2 flex mt-3 ml-10 p-2 items-center "> 
                    <span className="w-8 h-8 rounded-full flex items-center justify-center
                    bg-gradient-to-r from-gray-800 to-white text-white"><FaFileAlt /></span>
                    <p className="bg-gradient-to-r from-black to-white
                        text-transparent bg-clip-text font-bold 
                         ">Localfind</p>
                </div>
                <div className="flex mr-4 items-center gap-3 ">
                    <div className="flex ">
                    <span className="font-bold text-2xl"><IoMdNotifications /></span>
                    <span className="-mt-8 text-red-600 font-bold -ml-2 text-4xl">.</span>
                    </div>
                    <div >
                        <button className="bg-white rounded-2xl m-3 px-4 py-1 flex items-center gap-2
                    shadow-2xl border border-gray-400 ">
                             <span><IoMdLogOut /></span>
                         <p>Logout</p>
                        </button>
                    </div>
                </div>
            </div>

            

            <div className="  ">
               <Profile/>
            </div>


            <div className="-mt-15 ">
                <Dashboard/>
            </div>


            <div className="w-[90%]  mx-auto -mt-10 flex items-center justify-between bg-white rounded-2xl
            shadow-2xl m-3 p-2">
                <div className="flex items-center gap-3 px-2 w-[25%]  text-white bg-gradient-to-r from-black
               via-gray-400 to-white rounded-2xl">
                    <span className="ml-13"><FaArrowTrendUp /></span>
                    <p className="font-bold">Overview</p>
                </div>
                <div className="flex items-center gap-2 -ml-45">
                    <span><FaFile /></span>
                    <p className="font-bold">Bookings</p>
                </div>
                <div className="flex items-center gap-2 -ml-15">
                    <span className="font-bold"><FaRegHeart /></span>
                    <p className="font-bold">Saved</p>
                </div>
                <div className="flex items-center gap-2 -ml-15">
                    <span className="font-bold"><RiStarSLine /></span>
                    <p className="font-bold">Reviews</p>
                </div>
                <div className="flex items-center gap-2 mr-10">
                    <span className="font-bold"><IoSettingsOutline /></span>
                    <p className="font-bold">Settings</p>
                </div>
            </div>



            <div className="w-[90%] mx-auto bg-white rounded-2xl shadow-2xl ">
                <div className="flex justify-between gap-4">
                   <div className="w-[50%] bg-gray-100 shadow-2xl p-4 rounded-xl 
                   flex items-center justify-between">
                 <div className="flex items-center gap-1 -mt-35">
                    <span><FaFile /></span>
                    <p className="font-bold">Upcoming Bookings</p>
                 </div>
                 <div className="flex items-center gap-2 -mt-35">
                    <p className="font-bold">View All</p>
                    <span><IoIosArrowForward /></span>
                 </div>
                </div>
                <div className="w-[50%] bg-gray-100 shadow-2xl p-4 rounded-xl">
                      <div className="flex items-center gap-2 mt-3">
                        <span><FaArrowUpRightFromSquare /></span>
                        <p className="font-bold">Recent Activity</p>
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <span className="w-8 h-8 rounded-full flex items-center justify-center
                        bg-blue-300 text-blue-600"><CiStar /></span>
                        <p className="font-semibold">You reviewed the Grand Palace Restuarant</p>
                      </div>
                      <p className="text-xs ml-10">2 days ago</p>

                      <div className="flex items-center gap-2 mt-4">
                        <span className="w-8 h-8 rounded-full flex items-center justify-center
                        bg-green-300 text-green-600"><MdOutlineVerifiedUser /></span>
                        <p className="font-semibold"> Booking Confirmed at Serenity Spa</p>
                      </div>
                      <p className="text-xs ml-10">3 days ago</p>

                      <div className="w-[55%] flex items-center gap-3 rounded-2xl m-3 p-3 ml-75 -mt-9 bg-gray-100 shadow-2xl">
                        <span><AiOutlineLoading3Quarters /></span>
                        <p className="font-medium">processing Booking</p>
                      </div>

                      <div>
                        <p className="relative left-142 -mt-15 w-10 h-10 rounded-full flex items-center
                                    justify-center bg-gradient-to-r from-gray-700  to-white
                                     text-white"><IoIosMenu /></p> 
                      </div>

                      <div className="flex items-center gap-2 mt-4">
                        <span className="w-8 h-8 rounded-full flex items-center justify-center
                        bg-red-300 text-red-600"><CiHeart /></span>
                        <p className="font-semibold"> Saved 3 new Places</p>
                      </div>
                      <p className="text-xs ml-10">6 days ago</p>
                </div>
                </div>
            </div>



            <div className="bg-white w-[90%] mx-auto m-3 py-10 p-3 rounded-2xl">
                <div className="flex items-center mb-4 gap-2">
                <span><IoIosGift /></span>
                    <p className="font-bold">Recommended for You</p>
                </div>
             <div className="flex justify-between gap-3">
                <div className="w-[33%] bg-white shadow-2xl p-4 rounded-xl 
                     gap-2">
                    
                    
                         <img className="rounded-2xl w-full"
                         src={Salon} alt="The grand" />
                    <p className="font-bold mt-2 ">The Grand Palace Restuarant</p>
                    <p className="text-xs mt-3">Restuarants</p>
                    
                </div>

                <div className="w-[33%] bg-white shadow-2xl p-4 rounded-xl 
                     gap-2">
                    
                    
                         <img className="rounded-2xl w-full"
                         src={Salon} alt="The grand" />
                    <p className="font-bold mt-2 ">Pizza Paradise</p>
                    <p className="text-xs mt-3">Restuarants</p>
                    
                </div>

                <div className="w-[33%] bg-white shadow-2xl p-4 rounded-xl 
                     gap-2">
                    
                    
                         <img className="rounded-2xl w-full"
                         src={Salon} alt="The grand" />
                    <p className="font-bold mt-2 ">Sushi Master</p>
                    <p className="text-xs mt-3">Restuarants</p>
                    
                </div>
                
                
                </div>

            </div>


        </div>
    )
}
export default Overview