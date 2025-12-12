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
import Salon from "../../../../public/Booking&Overview/salon.jpg"
import { GrFormView } from "react-icons/gr"
import { CiCalendarDate } from "react-icons/ci"
import { LuAlarmClock } from "react-icons/lu";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoIosMenu } from "react-icons/io";

function Bookings(){
    return(
        <div className="w-full min-h-screen bg-gray-100 pb-10 ">

            <div className="bg-white flex items-center justify-between ">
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
                            <div className="flex items-center gap-3 px-2 ">
                                <span className="ml-13"><FaArrowTrendUp /></span>
                                <p className="font-bold">Overview</p>
                            </div>
                            <div className="flex items-center justify-center gap-2 -ml-20  w-[25%] text-white bg-gradient-to-r from-black
                           via-gray-400 to-white rounded-2xl">
                                <span><FaFile /></span>
                                <p className="font-bold">Bookings</p>
                            </div>
                            <div className="flex items-center gap-2 -ml-25">
                                <span className="font-bold"><FaRegHeart /></span>
                                <p className="font-bold">Saved</p>
                            </div>
                            <div className="flex items-center gap-2 -ml-15">
                                <span className="font-bold"><RiStarSLine /></span>
                                <p className="font-bold">Reviews</p>
                            </div>
                            <div className="flex items-center gap-2 mr-20">
                                <span className="font-bold"><IoSettingsOutline /></span>
                                <p className="font-bold">Settings</p>
                            </div>
                        </div>


                        <div className=" flex items-center justify-between w-[90%] mx-auto 
                        rounded-2xl m-3 p-3 px-5 ">
                            <p>
                                <p className="font-bold text-2xl">My Bookings</p>
                                <p className="font-semibold">Manage all your reservations</p>
                            </p>
                            <p className="flex items-center gap-2 px-3 text-white
                            bg-gradient-to-r from-black via-gray-400 to-white rounded-2xl">
                                <span className="font-bold text-3xl -mt-4
                                 bg-gradient-to-r from-black via-gray-400 to-white text-transparent bg-clip-text ">.</span>
                                <p>View Booking</p>
                            </p>
                        </div>

                        <div className="w-[90%] mx-auto bg-white shadow-2xl rounded-2xl m-3 p-7
                        flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <p>
                                     <img src={Salon}
                                className="rounded-2xl w-[60%]"  />
                                </p>
                               <p className="-ml-30">
                           <h1 className="text-2xl font-bold text-gray-800 ">The Grand Palace Restuarant</h1>
                            <div className="flex items-center gap-2 mt-3 text-sm">
                                      <div className="flex items-center gap-1">
                                        <span><CiCalendarDate /></span>
                                        <span>2025-12-30</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span><LuAlarmClock /></span>
                                        <span>02:20 PM</span>
                                      </div>
                                      <div className="flex items-center">
                                        <span>$</span>
                                      </div>
                                    </div>

                                    <div>
                                              <button  className="bg-white-400 rounded-full flex items-center gap-3 mt-4 px-4 border-b-1 hover:text-gray-900 ">
                                              <span > <GrFormView /></span>
                                               <span> view Details</span>
                                              </button> 
                                              </div>
                               </p>
                            
                            </div>
                            <div>
                                <div >
                                  <span className="text-xs font-medium bg-red-500 text-white-600 
                                  px-3 py-1 rounded-full">
                                                confirmed
                                        </span>
                                     </div>
                            </div>
                        </div>
                        <div className="w-[25%] flex items-center gap-3 rounded-2xl m-3 p-3 ml-250 -mt-20 bg-gray-100 shadow-2xl">
                                                <span><AiOutlineLoading3Quarters /></span>
                                                <p className="font-medium">processing Booking</p>
                                              </div>

                                              <div>
                            <p className="relative left-315 -mt-15 w-12 h-12 rounded-full flex items-center
                                                                justify-center bg-gradient-to-r from-gray-700  to-white
                                                                 text-white"><IoIosMenu /></p> 
                        </div>


                            <div className="w-[90%] mx-auto bg-white shadow-2xl rounded-2xl mt-8 m-3 p-7
                        flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <p>
                                     <img src={Salon}
                                className="rounded-2xl w-[60%]"  />
                                </p>
                               <p className="-ml-30">
                           <h1 className="text-2xl font-bold text-gray-800 ">Serenity & Spa</h1>
                            <div className="flex items-center gap-2 mt-3 text-sm">
                                      <div className="flex items-center gap-1">
                                        <span><CiCalendarDate /></span>
                                        <span>2025-12-03</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span><LuAlarmClock /></span>
                                        <span>07:04 AM</span>
                                      </div>
                                      <div className="flex items-center">
                                        <span>$</span>
                                      </div>
                                    </div>

                                    <div>
                                              <button  className="bg-white-400 rounded-full flex items-center gap-3 mt-4 px-4 border-b-1 hover:text-gray-900 ">
                                              <span > <GrFormView /></span>
                                               <span> view Details</span>
                                              </button> 
                                              </div>
                               </p>
                            
                            </div>
                            <div>
                                <div >
                                  <span className="text-xs font-medium bg-red-500 text-white-600 
                                  px-3 py-1 rounded-full">
                                                confirmed
                                        </span>
                                     </div>
                            </div>
                        </div>
                        



                        <div className="w-[90%] mx-auto bg-white shadow-2xl rounded-2xl m-3 p-7
                        flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <p>
                                     <img src={Salon}
                                className="rounded-2xl w-[60%]"  />
                                </p>
                               <p className="-ml-30">
                           <h1 className="text-2xl font-bold text-gray-800 ">PowerFit Gym</h1>
                            <div className="flex items-center gap-2 mt-3 text-sm">
                                      <div className="flex items-center gap-1">
                                        <span><CiCalendarDate /></span>
                                        <span>2025-11-10</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span><LuAlarmClock /></span>
                                        <span>09:00 AM</span>
                                      </div>
                                      <div className="flex items-center">
                                        <span>$</span>
                                      </div>
                                    </div>

                                    <div>
                                              <button  className="bg-white-400 rounded-full flex items-center gap-3 mt-4 px-4 border-b-1 hover:text-gray-900 ">
                                              <span > <GrFormView /></span>
                                               <span> view Details</span>
                                              </button> 
                                              </div>
                               </p>
                            
                            </div>
                            <div>
                                <div >
                                  <span className="text-xs font-medium bg-red-500 text-white-600 
                                  px-3 py-1 rounded-full">
                                                confirmed
                                        </span>
                                     </div>
                            </div>
                        </div>



                        <div className="w-[90%] mx-auto bg-white shadow-2xl rounded-2xl m-3 p-7
                        flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <p>
                                     <img src={Salon}
                                className="rounded-2xl w-[60%]"  />
                                </p>
                               <p className="-ml-30">
                           <h1 className="text-2xl font-bold text-gray-800 ">Sushi Master</h1>
                            <div className="flex items-center gap-2 mt-3 text-sm">
                                      <div className="flex items-center gap-1">
                                        <span><CiCalendarDate /></span>
                                        <span>2025-11-22</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span><LuAlarmClock /></span>
                                        <span>09:00 PM</span>
                                      </div>
                                      <div className="flex items-center">
                                        <span>$</span>
                                      </div>
                                    </div>

                                    <div>
                                              <button  className="bg-white-400 rounded-full flex items-center gap-3 mt-4 px-4 border-b-1 hover:text-gray-900 ">
                                              <span > <GrFormView /></span>
                                               <span> view Details</span>
                                              </button> 
                                              </div>
                               </p>
                            
                            </div>
                            <div>
                                <div >
                                  <span className="text-xs font-medium bg-red-500 text-white-600 
                                  px-3 py-1 rounded-full">
                                                confirmed
                                        </span>
                                     </div>
                            </div>
                        </div>

                        <div className="w-[90%] mx-auto bg-white shadow-2xl rounded-2xl m-3 p-7
                        flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <p>
                                     <img src={Salon}
                                className="rounded-2xl w-[60%]"  />
                                </p>
                               <p className="-ml-30">
                           <h1 className="text-2xl font-bold text-gray-800 ">SeaSide Resort & Spa</h1>
                            <div className="flex items-center gap-2 mt-3 text-sm">
                                      <div className="flex items-center gap-1">
                                        <span><CiCalendarDate /></span>
                                        <span>2025-12-21</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <span><LuAlarmClock /></span>
                                        <span>01:20 PM</span>
                                      </div>
                                      <div className="flex items-center">
                                        <span>$</span>
                                      </div>
                                    </div>

                                    <div>
                                              <button  className="bg-white-400 rounded-full flex items-center gap-3 mt-4 px-4 border-b-1 hover:text-gray-900 ">
                                              <span > <GrFormView /></span>
                                               <span> view Details</span>
                                              </button> 
                                              </div>
                               </p>
                            
                            </div>
                            <div>
                                <div >
                                  <span className="text-xs font-medium bg-red-500 text-white-600 
                                  px-3 py-1 rounded-full">
                                                confirmed
                                        </span>
                                     </div>
                            </div>
                        </div>


                        
                          <div>
                            <span className="h-5 mb-4"></span>
                          </div>



        </div>
    )
}
export default Bookings