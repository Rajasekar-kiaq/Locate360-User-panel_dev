import React from "react";
import { FaStar } from "react-icons/fa";
import { IoMdTrendingUp } from "react-icons/io";
import { CiLocationOn } from "react-icons/ci";
import { CiLollipop } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa";
import { MdOutlineVerified } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { WiStars } from "react-icons/wi";
import { BsPersonFill } from "react-icons/bs";

const SearchPageRow1 = ({images})=>{


    return(

            <div> 
                  <div  className=" border-1 border-gray-100 rounded-xl shadow-xl hover:scale-105">
                        <div> 
                          <div className='bg-cover  h-50 w-full rounded-t-xl ' style={{backgroundImage:`url(${images})`}}>
                              <div className='w-[95%] mx-auto flex justify-between items-center text-sm'>
                                <div className='m-3' >
                                     <p className=' bg-gradient-to-br from-yellow-600 to-gray-300  rounded-lg  text-md px-2 py-1 flex items-center'>
                                   <div> <WiStars className=" display : inline-block "/> Featured</div></p>
                               </div>
                                 <div>
                                    <p className='flex bg-green-500 text-white items-center gap-2 text-gray text-center px-2 py-0.5 rounded-lg'>
                                     <span><FaRegClock className=" display : inline-block " /> Open Now </span>
                                    </p>
                             </div>
                               </div>
               
                               <div className='ml-3 px-1 rounded-lg text-white bg-blue-700 w-24 text-md mr-44'>
                                 <div className=" display : inline-block "> <MdOutlineVerified  className =" display : inline-block "/> Verified </div>  
                                </div>
                             </div>     
                        </div> 
            
                        <div className=" px-6 mb-4">
                        <div className=" flex flex-row justify-between gap-20 mt-2 ">
                           <div className=" font-semibold text-2xl"> SuShi Master</div>
                            <div className="pb-3" > Restaurants </div> 
                        </div>
                         <div className=" flex flex-row justify-between ">
                           <div className=" flex flex-row justify-start">
                              <div  className="bg-blue-600 w-10 h-8 rounded-lg mt-4 py-1 p-2 text-white"> <p> 4.5 </p></div>
                              <div  className=" flex flex-col align-start flex-wrap ml-2"> 
                                   <div>
                                      <FaStar  className=" text-yellow-300 w-4 h-4 diplay : inline-block" />
                                      <FaStar  className=" text-yellow-300 w-4 h-4 diplay : inline-block" />
                                      <FaStar  className=" text-yellow-300 w-4 h-4 diplay : inline-block" />
                                      <FaStar  className=" text-yellow-300 w-4 h-4 diplay : inline-block" />
                                      <FaStar  className=" text-gray-300 w-4 h-4 diplay : inline-block" />     
                                   </div>
                                   <div> 234 </div>
                                   <div> Reviews</div>         
                              </div>
                           </div> 
            
                           <div className=" mt-4 tex-lg text-green-800"> 
                                <p> <BsPersonFill className=" display : inline-block"/> Excellent </p>
                           </div>
                            
                         </div>
            
                         <div className=" text-green-500 mb-3 font-bold "> 
                            <IoMdTrendingUp className=" display : inline-block " /> Popular Choice
                         </div>
            
                         <div> Fine Dining Experience Authentic with </div>
                         <div className=" mb-3"> Indian Cusine and Modern Ambiance </div>
                         <div> <p> <CiLocationOn className=" display : inline-block  mb-1 text-red-500"/> 123 Main Street , Downtown </p></div>
                         <div className=" flex flex-row justify-between mt-1"> 
                            <div><CiLollipop className=" text-red-700 display : inline-block"/> 1.2 km away </div>
                            <div className=" text-red-600 text-lg mb-1"> $$$</div>
            
                         </div>
            
                         <div className=" flex flex-row justify-between"> 
                           <button className=" border-1 border-gray-500 p-2 text-md m-2 rounded-lg px-10"> <IoCallOutline  className=" display : inline-block "/> call</button>
                           <button  className=" bg-orange-600 p-2 text-md m-2 rounded-lg text-white"> See Availability </button>
                         </div>
            
                         <div className=" text-center text-green-600 font-md ml-2 mr-2"> <MdOutlineVerified  className=" display : inline-block "/> Verified Business . Secure Bookings </div>
                         </div>
                    </div>         
              </div>
         
    );
}


export default SearchPageRow1;