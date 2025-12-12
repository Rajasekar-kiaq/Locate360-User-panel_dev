import React from 'react'
import { LuPhone } from 'react-icons/lu'
import pizza from '../../../../../public/RestaurantsServiceCategory/pizza.jpeg'
import { TfiMedallAlt } from "react-icons/tfi";
import { MdOutlineVerified } from "react-icons/md";
import { CiLocationOn, CiStar } from "react-icons/ci";
import { GrLocationPin } from "react-icons/gr";
import { BsStars } from "react-icons/bs";
import { GoClock } from "react-icons/go";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { PiDotOutlineFill } from "react-icons/pi";
import { GrLocation } from "react-icons/gr";
import { FaUserGroup } from "react-icons/fa6";

function RestaurantBuisnessCard() {
  return (
    <div className='flex gap-5 flex-wrap'>
       <div className='basis-[30%] max-w-[33%]  rounded-xl shadow-md bg-white overflow-hidden flex-1'>
            <div className='bg-cover  h-55  ' style={{backgroundImage:`url(${pizza})`}}>
                {/* <img src={pizza} alt="" /> */}
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className='mb-2  bg-gradient-to-r from-amber-300  to-amber-500/50 rounded-lg  text-center px-2 py-0.5 flex items-center'>
                      <span><BsStars/></span><span>Featured</span></p>
                     <p className="flex items-center space-x-1 text-center px-2 py-0.5  bg-blue-500 text-white text-xs  rounded-lg">
                          <MdOutlineVerified className="text-xs" />
                          <span>verified</span>
                      </p>
                </div>
                <div>
                    <p className='bg-green-500 flex items-center gap-2 text-white text-center px-2 py-0.5 rounded-lg'>
                      <span><GoClock /></span><span>Open Now</span></p>
                </div>
                
               </div>
                <div className='flex justify-end mr-5  top-0'>
                   <p className='bg-red-600 h-10 w-10 text-center  rounded-lg text-white  text-sm font-bold '>
                      <span className='block opacity-70 '>Save</span>
                      <span className='block  '>15 %</span>
                      
                    </p>
                </div>
                
            </div>
            <div className='w-[90%] mx-auto'>
            <div className='flex justify-between items-center mt-6 '>
                <h2 className='font-bold text-xl'>The Grand</h2>
                <p className='bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs'>Restaurants</p>
            </div>
            <div className='flex justify-between bg-gray-300/50 py-1 px-2 rounded-lg items-center'>
              <div className='flex justify-between items-center gap-1.5'>
               <p className='bg-blue-950/90  px-3 py-1 text-white  rounded-lg text-sm'>4.5</p>
              
                <p className="text-xs">
                  <span className="flex items-center gap-0.5 text-lg pt-2">
                    <span className='flex items-center gap-0.5 text-yellow-300'><FaStar /><FaStar /><FaStar /><FaStar /></span><FaStar className='text-gray-100' />
                  </span>
    
                  <span className="block">234</span>
                  <span className="block">reviews</span>
                </p>
              </div>
              <div>
                <p className='text-xs p-1 bg-green-300/60 gap-1 px-2 py-0.5 flex justify-center items-center  text-green-700 rounded-xl'>
                 <span><TfiMedallAlt /></span>
                 <span>Excellent</span>
                </p>
              </div>
            </div>
            <div>
            <div>
               <p className='text-green-500 my-3 flex items-center gap-1.5 text-sm'>
                <span><FaArrowTrendUp/></span>
                <span> Popular choice</span>
                
             </p>
            </div>
    
         <div className='text-gray-400 text-sm'>
            <p className='mb-4'>
                Fine dining experience with authentic indian cuisine and modern ambiance</p>
            <div> 
              <div className='flex  items-center gap-1'>
                   <span className='text-orange-600'><GrLocation  /></span>
                  <span>123 Main Street,Downtown</span>
              </div>
                <div className='flex justify-between  items-center'>
                  <div className='flex  items-center gap-1'><GrLocationPin /><span>1.2 km away</span></div>
                <span className='text-orange-500  font-bold '>
                    <span className='mr-2 text-gray-400'>$$$$$</span><span className='text-lg'>$$$</span>
                    <span className='block text-gray-400'>$</span>
              </span>        </div>
                <p className='border-b shadow-2xl border-gray-300 m-4'></p>
                
            </div>
         </div>
            </div>
    
            <div className="flex mb-4 gap-x-3 w-full">
              
             <div className="flex items-center justify-center gap-x-1.5 flex-1 bg-white text-sm font-semibold px-5 py-2 border-2 border-gray-200 rounded-xl">
                <LuPhone />
                <button>Call</button>
              </div>
            
              <div className=" flex-1 text-white bg-orange-500 px-5 py-2 border-2 border-gray-200 rounded-xl">
                <button>See Availability</button>
                
                
        </div>
            
            </div>
            <div className='text-green-500  bg-green-300/40 p-1.5 mb-2 rounded-lg text-sm  text-center'>
                <p className='flex items-center justify-center ' >
                    <span><MdOutlineVerified className="text-xs mr-2" /></span>
                    <span>Verified Business</span>
                     <span className=' text-lg  text-green-500 '><PiDotOutlineFill/></span>
                    <span>Secure Booking</span>
                </p>
            </div>
            </div>
          
       </div>
       <div className='basis-[30%] max-w-[33%]   rounded-xl shadow-md bg-white overflow-hidden flex-1'>
            <div className='bg-cover  h-55  ' style={{backgroundImage:`url(${pizza})`}}>
                {/* <img src={pizza} alt="" /> */}
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className='mb-2 bg-gradient-to-r from-amber-300  to-amber-500/50 rounded-lg  text-center px-2 py-0.5 flex items-center'>
                      <span><BsStars/></span><span>Featured</span></p>
                     <p className="flex items-center space-x-1 text-center px-2 py-0.5  bg-blue-500 text-white text-xs  rounded-lg">
                          <MdOutlineVerified className="text-xs" />
                          <span>verified</span>
                      </p>
                </div>
                <div>
                    <p className='bg-green-500 flex items-center gap-2 text-white text-center px-2 py-0.5 rounded-lg'>
                      <span><GoClock /></span><span>Open Now</span>
                    </p>
                   
                </div>
              
               </div>
                 <div className='flex justify-end mr-5 text-sm font-bold top-0'>
                   <p className='bg-red-600 h-10 w-10 text-center   rounded-lg text-white  text-xs '>
                      <span className='block opacity-70 '>Save</span>
                      <span className='block '>27</span>
                      <span className='block '>%</span>
                    </p>
                </div>
                
            </div>
            <div className='w-[90%] mx-auto'>
            <div className='flex justify-between items-center mt-6 '>
                <h2 className='font-bold text-xl'>Pizza Paradise</h2>
                <p className='bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs'>Restaurants</p>
            </div>
            <div className='flex justify-between bg-gray-300/50 py-1 px-2 rounded-lg items-center'>
              <div className='flex justify-between items-center gap-1.5'>
               <p className='bg-blue-950/90 text-white  px-3 py-1 rounded-lg text-sm'>4.7</p>
              
                <p className="text-xs">
                  <span className="flex items-center gap-0.5 text-lg pt-2">
                    <span className='flex items-center gap-0.5 text-yellow-300'><FaStar /><FaStar /><FaStar /><FaStar /></span><FaStar className='text-gray-100' />
                  </span>
    
                  <span className="block">567</span>
                  <span className="block">reviews</span>
                </p>
              </div>
              <div>
                <p className='text-xs p-1 bg-green-300/60 gap-1 px-2 py-0.5 flex justify-center items-center  text-green-700 rounded-xl'>
                 <span><TfiMedallAlt /></span>
                 <span>Excellent</span>
                </p>
              </div>
            </div>
            <div>
            <div>
               <p className=' text-amber-600 my-3 flex items-center gap-1.5 text-sm'>
                <span><AiOutlineThunderbolt/></span>
                <span>Quick response time</span>
                
             </p>
            </div>
    
         <div className='text-gray-400 text-sm'>
            <p className='mb-4'>
               Authentic wood-fired pizzas and italian delicacies.            </p>
            <div> 
              <div className='flex  items-center gap-1'>
                   <span className='text-orange-600 font-bold'><GrLocation /></span>
                  <span>45 College Street,University Dist</span>
              </div>
                <div className='flex justify-between items-center gap-1'>
                  <div>
                    <div className='flex  items-center'><GrLocationPin  /><span>2.3 km </span></div>
                    <span className=''>away</span>
                    </div>
                  
                  <span className='text-orange-500 font-bold'><span className='mr-2 text-gray-400'>$$$</span>
                  <span className='text-lg'>$$</span>
                  <span className='block text-gray-400'>$</span></span>
                </div>
                <p className='border-b shadow-2xl border-gray-300 m-4'></p>
                
            </div>
         </div>
            </div>
    
            <div className="flex mb-4 gap-x-3 w-full">
              
             <div className="flex items-center justify-center gap-x-1.5 flex-1 bg-white text-sm font-semibold px-5 py-2 border-2 border-gray-200 rounded-xl">
                <LuPhone />
                <button>Call</button>
              </div>
            
              <div className=" flex-1 text-white bg-orange-500 px-5 py-2 border-2 border-gray-200 rounded-xl">
                <button>See Availability</button>
                
                
        </div>
            
            </div>
            <div className='text-green-500  bg-green-300/40 p-1.5 mb-2 rounded-lg text-sm  text-center'>
                <p className='flex items-center justify-center' >
                    <span><MdOutlineVerified className="text-xs mr-2" /></span>
                    <span>Verified Business</span>
                    <span className=' text-lg  text-green-500 '><PiDotOutlineFill/></span>
                    <span>Secure Booking</span>
                </p>
            </div>
            </div>
          
       </div>
      <div className='basis-[30%] max-w-[33%]   rounded-xl shadow-md bg-white overflow-hidden flex-1'>
              <div className='bg-cover  h-55  ' style={{backgroundImage:`url(${pizza})`}}>
                  {/* <img src={pizza} alt="" /> */}
                 <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                   <div className='m-3' >
                       <p className="flex items-center space-x-1 text-center px-2 py-1  bg-blue-500 text-white text-xs  rounded-lg">
                            <MdOutlineVerified className="text-xs" />
                            <span>Verified</span>
                        </p>
                  </div>
                  <div>
                      <p className='bg-green-500 flex items-center gap-2 text-white text-center px-2 py-0.5 rounded-lg'>
                        <span><GoClock /></span><span>Open Now</span></p>
                  </div>
                 </div>
                  
              </div>
              <div className='w-[90%] mx-auto'>
              <div className='flex justify-between items-center mt-6 '>
                  <h2 className='font-bold text-xl'>Sushi Master</h2>
                  <p className='bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs'>Restaurants</p>
              </div>
              <div className='flex justify-between bg-gray-300/50 py-1 px-2 rounded-lg items-center'>
                <div className='flex justify-between items-center gap-1.5'>
                 <p className='bg-blue-950/90  px-3 py-1 text-white  rounded-lg text-sm'>4.9</p>
                
                  <p className="text-xs">
                    <span className="flex items-center gap-0.5 text-lg pt-2">
                      <span className='flex items-center gap-0.5 text-yellow-300'><FaStar /><FaStar /><FaStar /><FaStar /></span><FaStar className='text-gray-100' />
                    </span>
      
                    <span className="block">423</span>
                    <span className="block">reviews</span>
                  </p>
                </div>
                <div>
                  <p className='text-xs p-1 bg-green-300/60 gap-1 px-2 py-0.5 flex justify-center items-center  text-green-700 rounded-xl'>
                   <span><TfiMedallAlt /></span>
                   <span>Excellent</span>
                  </p>
                </div>
              </div>
              <div>
              <div>
                 <p className='text-blue-700 my-3 flex items-center gap-1.5 text-sm'>
                  <span><FaUserGroup/></span>
                  <span>21 people viewed this today</span>
                  
               </p>
              </div>
      
           <div className='text-gray-400 text-sm'>
              <p className='mb-4'>
                  Premium Japanese sushi and sashimi by expert chefs</p>
              <div> 
                <div className='flex  items-center gap-1'>
                     <span className='text-orange-600'><GrLocation  /></span>
                    <span>789 Harbor View,Waterfro</span>
                </div>
                 <div className='flex justify-between items-center gap-1'>
                               <div>
                                 <div className='flex  items-center'><GrLocationPin  /><span>3.5 km </span></div>
                                 <span className=''>away</span>
                                 </div>
                               
                              <span className='text-orange-500 font-bold'>$$$$</span>
      
                             </div>
                  <p className='border-b shadow-2xl border-gray-300 m-4'></p>
                  
              </div>
           </div>
              </div>
      
              <div className="flex mb-4 gap-x-3 w-full">
                
               <div className="flex items-center justify-center gap-x-1.5 flex-1 bg-white text-sm font-semibold px-5 py-2 border-2 border-gray-200 rounded-xl">
                  <LuPhone />
                  <button>Call</button>
                </div>
              
                <div className=" flex-1 text-white bg-orange-500 px-5 py-2 border-2 border-gray-200 rounded-xl">
                  <button>See Availability</button>
                  
                  
          </div>
              
              </div>
              <div className='text-green-500  bg-green-300/40 p-1.5 mb-2 rounded-lg text-sm  text-center'>
                  <p className='flex items-center justify-center ' >
                      <span><MdOutlineVerified className="text-xs mr-2" /></span>
                      <span>Verified Business</span>
                       <span className=' text-lg  text-green-500 '><PiDotOutlineFill/></span>
                      <span>Secure Booking</span>
                  </p>
              </div>
              </div>
            
      </div>
      <div className='basis-1/3 max-w-[33%]   rounded-xl shadow-md bg-white overflow-hidden flex-1'>
                <div className='bg-cover  h-55  ' style={{backgroundImage:`url(${pizza})`}}>
                    {/* <img src={pizza} alt="" /> */}
                   <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                     <div className='m-3' >
                        
                         <p className="flex items-center space-x-1 text-center px-2 py-0.5  bg-blue-500 text-white text-xs  rounded-lg">
                              <MdOutlineVerified className="text-xs" />
                              <span>verified</span>
                          </p>
                    </div>
                    <div>
                        <p className='bg-green-500 flex items-center gap-2 text-white text-center px-2 py-0.5 rounded-lg'>
                          <span><GoClock /></span><span>Open Now</span></p>
                    </div>
                   </div>
                    
                </div>
                <div className='w-[90%] mx-auto'>
                <div className='flex justify-between items-center mt-6 '>
                    <h2 className='font-bold text-xl'>Cafe Mocha</h2>
                    <p className='bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs'>Restaurants</p>
                </div>
                <div className='flex justify-between bg-gray-300/50 py-1 px-2 rounded-lg items-center'>
                  <div className='flex justify-between items-center gap-1.5'>
                   <p className='bg-blue-950/90  px-3 py-1 text-white  rounded-lg text-sm'>4.6</p>
                  
                    <p className="text-xs">
                      <span className="flex items-center gap-0.5 text-lg pt-2">
                        <span className='flex items-center gap-0.5 text-yellow-300'><FaStar /><FaStar /><FaStar /><FaStar /></span><FaStar className='text-gray-100' />
                      </span>
        
                      <span className="block">891</span>
                      <span className="block">reviews</span>
                    </p>
                  </div>
                  <div>
                    <p className='text-xs p-1 bg-green-300/60 gap-1 px-2 py-0.5 flex justify-center items-center  text-green-700 rounded-xl'>
                     <span><TfiMedallAlt /></span>
                     <span>Excellent</span>
                    </p>
                  </div>
                </div>
                <div>
                <div>
                   <p className='text-green-500 my-3 flex items-center gap-1.5 text-sm'>
                    <span><FaArrowTrendUp/></span>
                    <span> Popular choice</span>
                    
                 </p>
                </div>
        
             <div className='text-gray-400 text-sm'>
                <p className='mb-4'>
                    Cozy coffee shop with artisan brews and fresh pastries</p>
                <div> 
                  <div className='flex  items-center gap-1'>
                       <span className='text-orange-600'><GrLocation  /></span>
                      <span>22 Park Lane, Arts Distr</span>
                  </div>
                    <div className='flex justify-between items-center gap-1'>
                                  <div>
                                    <div className='flex  items-center'><GrLocationPin  /><span>2.3 km </span></div>
                                    <span className=''>away</span>
                                    </div>
                                  
                                  <span className='text-orange-500 font-bold'><span className='mr-2 text-gray-400'></span>$
                                  <span className='block text-gray-400'></span></span>
                                </div>
                    <p className='border-b shadow-2xl border-gray-300 m-4'></p>
                    
                </div>
             </div>
                </div>
        
                <div className="flex mb-4 gap-x-3 w-full">
                  
                 <div className="flex items-center justify-center gap-x-1.5 flex-1 bg-white text-sm font-semibold px-5 py-2 border-2 border-gray-200 rounded-xl">
                    <LuPhone />
                    <button>Call</button>
                  </div>
                
                  <div className=" flex-1 text-white bg-orange-500 px-5 py-2 border-2 border-gray-200 rounded-xl">
                    <button>See Availability</button>
                    
                    
            </div>
                
                </div>
                <div className='text-green-500  bg-green-300/40 p-1.5 mb-2 rounded-lg text-sm  text-center'>
                    <p className='flex items-center justify-center ' >
                        <span><MdOutlineVerified className="text-xs mr-2" /></span>
                        <span>Verified Business</span>
                         <span className=' text-lg  text-green-500 '><PiDotOutlineFill/></span>
                        <span>Secure Booking</span>
                    </p>
                </div>
                </div>
      </div>
      </div>
   
  )
}

export default RestaurantBuisnessCard
