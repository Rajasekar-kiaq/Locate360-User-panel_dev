import React from 'react'
import Hero from '../../Explore Places/Placesoverviewpage/component/Hero'
import { LuBuilding2 } from "react-icons/lu";
import { PiLessThanBold } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";
import { CiMap } from "react-icons/ci";
import Img2 from "../../../../public/PlacesOverviewImage/daylight.jpg";
import { CiHeart } from "react-icons/ci";
import { FaStar } from "react-icons/fa";
import Img3 from "../../../../public/PlacesOverviewImage/mountain.jpg";
// import BusinessCard from '../../components/BuisnessCard';
// import Card from '../../components/card';
import { GoClock } from "react-icons/go";
import { IoNavigateOutline } from "react-icons/io5";
const PlacesOverviewPage = () => {
  return (
    <div>
    <div className='flex justify-between p-3'>
    <div className='flex'>
        <PiLessThanBold className='m-2 md:ml-10' /><p className='m-1'>Back</p> 
        <LuBuilding2 className='m-2 bg-black text-white w-6 h-6 rounded-md p-1 ' /><p className='m-1 text-xl font-semibold'>LocalFind</p>
    </div>
    <div className='flex'>
      <IoLocationOutline className='m-2 w-5 h-5'/><p className='m-1 md:mr-10'>Mumbai, Maharashtra Edit</p>      
    </div>
    </div>

    <Hero/>
    <div className='md:mx-10'>
      <button className='bg-black text-white m-2 p-2 rounded-2xl border border-gray-300'>All Places</button>
      <button className='m-2 p-2 rounded-2xl border border-gray-300'>Historical</button>
      <button className='m-2 p-2 rounded-2xl border border-gray-300'>Monument</button>
      <button className='m-2 p-2 rounded-2xl border border-gray-300'>palace</button>
      <button className='m-2 p-2 rounded-2xl border border-gray-300'>Religious</button>
      <button className='m-2 p-2 rounded-2xl border border-gray-300'>Nature</button>
    </div>

    <div className='flex justify-between md:mx-12 mx-2 '>
      <div className='text-2xl font-bold'>
        6 Places found
      </div>
      <div className='rounded-xl border border-gray-300 px-2'>
        <CiMap className="display : inline-block mx-1"/>
        <p className="display : inline-block text-sm font-semibold">Map View</p> 
      </div>      
    </div>

    <div className='md:grid grid-cols-3'>
    <div className=' m-2 shadow-2xl border rounded-2xl border-none'>
    <div className='bg-cover  h-50 w-full rounded-t-xl ' style={{backgroundImage:`url(${Img2})`}}>
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className='mb-2 bg-white opacity-50 rounded-lg  text-gray px-2 py-0.5 flex items-center'>
                      <span>Historical</span></p>
                </div>
                <div>
                    <p className='flex bg-white opacity-50 items-center gap-2 text-gray text-center px-2 py-0.5 rounded-lg'>
                      <span><CiHeart /></span>
                      </p>
                </div>
               </div>

               <div className='mt-20 ml-5'>
                <p className='font-bold'>Taj mahal</p>
                <p>Agar, Uttar Pradesh</p>
               </div>
            </div>
            <div className='flex justify-between mt-5 mb-2 px-3'>
                <div>
                <FaStar className="display : inline-block text-amber-300 mr-1" />
                <p className='display : inline-block font-bold'>4.8</p> 
                <p className='display : inline-block'>(15,234)</p>
                <p>₹50</p>
               </div>

               <div>
                <p className='flex justify-end'><IoNavigateOutline className='display : inline-block mr-1 mt-1.5' />2.5km</p>
                <p><GoClock className='display : inline-block mr-1' />6:00AM</p>
               </div>
            </div>      
            </div>
          
             <div className=' m-2 shadow-2xl border rounded-2xl border-none'>
            <div className='bg-cover  h-50 w-full rounded-t-xl' style={{backgroundImage:`url(${Img3})`}}>
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className='mb-2 bg-white opacity-50 rounded-lg  text-gray px-2 py-0.5 flex items-center'>
                      <span>Monument</span></p>
                </div>
                <div>
                      <p className='flex bg-white opacity-50 items-center gap-2 text-gray text-center px-2 py-0.5 rounded-lg'>
                      <span><CiHeart /></span>
                      </p>
                </div>
               </div>

               <div className='mt-20 ml-5 text-white'>
                <p className='font-bold'>Taj mahal</p>
                <p>Agar, Uttar Pradesh</p>
               </div>
            </div>
            <div className='flex justify-between mt-5 mb-2 px-3'>
                <div>
                <FaStar className="display : inline-block text-amber-300 mr-1" />
                <p className='display : inline-block font-bold'>4.8</p> 
                <p className='display : inline-block'>(15,234)</p>
                <p>₹50</p>
               </div>

               <div>
                <p className='flex justify-end'><IoNavigateOutline className='display : inline-block mr-1 mt-1.5' />2.5km</p>
                <p><GoClock className='display : inline-block mr-1' />6:00AM</p>
               </div>
            </div>
            
            </div>

             <div className=' m-2 shadow-2xl border rounded-2xl border-none'>
    <div className='bg-cover  h-50 w-full rounded-t-xl ' style={{backgroundImage:`url(${Img2})`}}>
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className='mb-2 bg-white opacity-50 rounded-lg  text-gray px-2 py-0.5 flex items-center'>
                      <span>Palace</span></p>
                </div>
                <div>
                    <p className='flex bg-white opacity-50 items-center gap-2 text-gray text-center px-2 py-0.5 rounded-lg'>
                      <span><CiHeart /></span>
                      </p>
                </div>
               </div>

               <div className='mt-20 ml-5'>
                <p className='font-bold'>Taj mahal</p>
                <p>Agar, Uttar Pradesh</p>
               </div>
            </div>
            <div className='flex justify-between mt-5 mb-2 px-3'>
                <div>
                <FaStar className="display : inline-block text-amber-300 mr-1" />
                <p className='display : inline-block font-bold'>4.8</p> 
                <p className='display : inline-block'>(15,234)</p>
                <p>₹50</p>
               </div>

               <div>
                <p className='flex justify-end'><IoNavigateOutline className='display : inline-block mr-1 mt-1.5' />2.5km</p>
                <p><GoClock className='display : inline-block mr-1' />Open for 24 hours</p>
               </div>
            </div>
            
            </div>

             <div className='m-2 shadow-2xl border rounded-2xl border-none'>
    <div className='bg-cover  h-50 w-full rounded-t-xl' style={{backgroundImage:`url(${Img3})`}}>
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className='mb-2 bg-white opacity-50 rounded-lg  text-gray px-2 py-0.5 flex items-center'>
                      <span>Palace</span></p>
                </div>
                <div>
                    <p className='flex bg-white opacity-50 items-center gap-2 text-gray text-center px-2 py-0.5 rounded-lg'>
                      <span><CiHeart /></span>
                      </p>
                </div>
               </div>

               <div className='mt-20 ml-5 text-white'>
                <p className='font-bold'>Taj mahal</p>
                <p>Agar, Uttar Pradesh</p>
               </div>
            </div>
            <div className='flex justify-between mt-5 mb-2 px-3'>
                <div>
                <FaStar className="display : inline-block text-amber-300 mr-1" />
                <p className='display : inline-block font-bold'>4.8</p> 
                <p className='display : inline-block'>(15,234)</p>
                <p>₹50</p>
               </div>

               <div>
                <p className='flex justify-end'><IoNavigateOutline className='display : inline-block mr-1 mt-1.5' />2.5km</p>
                <p><GoClock className='display : inline-block mr-1' />6:00AM</p>
               </div>
            </div>
            
            </div>

             <div className='m-2 shadow-2xl border rounded-2xl border-none'>
    <div className='bg-cover  h-50 w-full rounded-t-xl' style={{backgroundImage:`url(${Img2})`}}>
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className='mb-2 bg-white opacity-50 rounded-lg  text-gray px-2 py-0.5 flex items-center'>
                      <span>Historical</span></p>
                </div>
                <div>
                    <p className='flex bg-white opacity-50 items-center gap-2 text-gray text-center px-2 py-0.5 rounded-lg'>
                      <span><CiHeart /></span>
                      </p>
                </div>
               </div>

               <div className='mt-20 ml-5'>
                <p className='font-bold'>Taj mahal</p>
                <p>Agar, Uttar Pradesh</p>
               </div>
            </div>
            <div className='flex justify-between mt-5 mb-2 px-3'>
                <div>
                <FaStar className="display : inline-block text-amber-300 mr-1" />
                <p className='display : inline-block font-bold'>4.8</p> 
                <p className='display : inline-block'>(15,234)</p>
                <p>₹50</p>
               </div>

               <div>
                 <p className='flex justify-end'><IoNavigateOutline className='display : inline-block mr-1 mt-1.5' />2.5km</p>
                <p><GoClock className='display : inline-block mr-1' />6:00AM</p>
               </div>
            </div>
            
            </div>

             <div className='m-2 shadow-2xl border rounded-2xl border-none'>
    <div className='bg-cover  h-50 w-full rounded-t-xl' style={{backgroundImage:`url(${Img3})`}}>
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className='mb-2 bg-white opacity-50 rounded-lg  text-gray px-2 py-0.5 flex items-center'>
                      <span>Palace</span></p>
                </div>
                <div>
                    <p className='flex bg-white opacity-50 items-center gap-2 text-gray text-center px-2 py-0.5 rounded-lg'>
                      <span><CiHeart /></span>
                      </p>
                </div>
               </div>

               <div className='mt-20 ml-5 text-white'>
                <p className='font-bold'>Taj mahal</p>
                <p>Agar, Uttar Pradesh</p>
               </div>
            </div>
            <div className='flex justify-between mt-5 mb-2 px-3'>
                <div>
                <FaStar className="display : inline-block text-amber-300 mr-1" />
                <p className='display : inline-block font-bold'>4.8</p> 
                <p className='display : inline-block'>(15,234)</p>
                <p>₹50</p>
               </div>

               <div>
                <p className='flex justify-end'><IoNavigateOutline className='display : inline-block mr-1 mt-1.5' />2.5km</p>
                <p><GoClock className='display : inline-block mr-1' />6:00AM</p>
               </div>
            </div>
            
            </div>
          
            </div>
    </div>

    
  )
}

export default PlacesOverviewPage