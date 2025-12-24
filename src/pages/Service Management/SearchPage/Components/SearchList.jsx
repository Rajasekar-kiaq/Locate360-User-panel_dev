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
import { useNavigate } from "react-router-dom";

const SearchList = ({images})=>{

   const navigate = useNavigate();

   const HandleClick = (id) => navigate(`/carddetails/${id}`);
   const HandleCall = (id) => navigate(`/call/${id}`);
   const HandleAvailability = (id) => navigate(`/availability/${id}`);

    return(
            <div > 
                  <div  className=" flex flex-row gap-2 justify-between bg-gray-300 px-5 hover:bg-pink-100 py-4 border-1 border-gray-100 rounded-xl shadow-sm hover: shadow-pink-200 mt-6 hover:scale-105">
                        <div onClick ={()=> HandleClick(images.id)} > 
                          <div className='bg-cover  h-50 w-70 rounded-xl ' style={{backgroundImage:`url(${images.img})`}}>
                              <div className='w-[95%] mx-auto flex justify-between items-center text-sm'>
                                <div className='m-3' >
                                     <div className=' bg-gradient-to-br from-yellow-600 to-gray-300  rounded-lg  text-md px-2 py-1 flex items-center'>
                                   <div> <WiStars className=" display : inline-block "/> Featured</div></div>
                               </div>
                                 <div>
                                    
                                     <div>{images.status === "Open Now" && (
                                      <div>
                                       <div className='flex bg-green-500 text-white items-center gap-2 text-gray text-center px-2 py-0.5 rounded-lg'>
                                         <FaRegClock className="display : inline-block" /> {images.status}
                                      </div>
                                      </div>
                                     )}
                                    </div>
                                    
                             </div>
                               </div>
                            <div>
                              { images.verify == "Verified" &&
                               (<div className='ml-3 px-1 rounded-lg text-white bg-blue-700 w-24 text-md mr-44'>
                                 <div className=" display : inline-block "> <MdOutlineVerified  className =" display : inline-block "/> {images.verify} </div>  
                                </div>)}
                            </div>  
                             </div>     
                        </div> 
            
                        <div className=" px-6 mb-4">
                        <div className=" flex flex-row justify-between gap-20 mt-2 ">
                           <div className=" font-semibold text-2xl"> {images.name} </div>
                            <div className="pb-3" > {images.categories} </div> 
                        </div>
                         <div className=" flex flex-row justify-between ">
                           <div className=" flex flex-row justify-start">
                              <div  className="bg-blue-600 w-10 h-8 rounded-lg mt-4 py-1 p-2 text-white"> <p> {images.star} </p></div>
                              <div  className=" flex flex-col align-start flex-wrap ml-2"> 
                                   <div>
                                      <FaStar  className=" text-yellow-300 w-4 h-4 diplay : inline-block" />
                                      <FaStar  className=" text-yellow-300 w-4 h-4 diplay : inline-block" />
                                      <FaStar  className=" text-yellow-300 w-4 h-4 diplay : inline-block" />
                                      <FaStar  className=" text-yellow-300 w-4 h-4 diplay : inline-block" />
                                      <FaStar  className=" text-gray-300 w-4 h-4 diplay : inline-block" />     
                                   </div>
                                   <div> {images.reviews} </div>
                                   <div> Reviews</div>         
                              </div>
                           </div> 
            
                           <div className=" mt-4 tex-lg text-green-800"> 
                                <p> <BsPersonFill className=" display : inline-block"/> Excellent </p>
                           </div>
                            
                         </div>
            
                         <div className=" text-green-500 mb-3 font-bold "> 
                            <IoMdTrendingUp className=" display : inline-block " /> {images.opinion}
                         </div>
            
                         <div className=" mb-3"> {images.info} </div>
                        
                        </div>


                        <div className="mt-1">
                         <div> <p> <CiLocationOn className=" display : inline-block  text-sm mb-1 text-red-500"/> {images.location} </p></div>
                         <div className=" flex flex-row justify-between mt-1"> 
                            <div><CiLollipop className=" text-red-700 display : inline-block"/> {images.km} km away </div>
                            <div className=" text-red-600 text-lg mb-5">{images.amount}</div>
            
                         </div>
            
                         <div className=" flex flex-row justify-between mb-3"> 
                           <button
                           onClick= {() => HandleCall(images.id)}
                           className=" border-1 border-gray-500 p-2 text-md m-2 rounded-lg px-10 hover:bg-green-600 hover:text-white"> <IoCallOutline  className=" display : inline-block "/> call</button>
                           <button 
                           onClick={() => HandleAvailability(images.id)}
                           className=" bg-orange-600 p-2 text-md m-2 rounded-lg text-white hover:bg-blue-600 hover:text-white"> See Availability </button>
                         </div>
            
                         <div className=" text-center text-green-600 font-md mb-2 mt-2 ml-2 mr-2"> <MdOutlineVerified  className=" display : inline-block "/> Verified Business . Secure Bookings </div>
                         </div>
                    </div>         
              </div>
         
    );
}


export default SearchList;