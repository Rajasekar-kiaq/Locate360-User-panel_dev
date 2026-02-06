import React, { useEffect, useState } from 'react'
import { LuPhone } from 'react-icons/lu'
import pizza from '@/assets/restaurants_service_category/pizza2.jpeg'
import { TfiMedallAlt } from "react-icons/tfi";
import { MdOutlineVerified } from "react-icons/md";
import { GrLocationPin } from "react-icons/gr";
import { BsStars } from "react-icons/bs";
import { GoClock } from "react-icons/go";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaRegHeart, FaStar } from "react-icons/fa";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { PiDotOutlineFill } from "react-icons/pi";
import { GrLocation } from "react-icons/gr";
import { FaUserGroup } from "react-icons/fa6";
import { useNavigate, useParams } from 'react-router-dom';
import { routePath } from '@/routes/routePath';

const RestaurantBuisnessCard=({search,filterRating,filterPrice,view})=> {
 
const { params } = useParams(); 
  const Navigate=useNavigate()
    const datas=[{
      id:1,
    title:"The Grand",
   location:"123 Main Street,Downtown",
   image:pizza,
   featured:true,
   rating:4.5,
   percentage:"28%",
   views:"234",
   content:"Popular choice",
   desc:"Fine dining experience with authentic indian cuisine and modern ambiance",
   km:"1.2km",
   discount:true,
   textcolor:"text-green-500",
   icon:<FaArrowTrendUp/>,
   price:"$$$",
   Oprice:"$",
   category : "Restaurant"

},
{  
  id:2,
    title:"Pizza Paradise",
   location:"45 College Street,University Dist",
   featured:true,
   image:pizza,
   rating:"4.7",
   percentage:"20%",
   views:"567",
   content:"Quick response time",
   desc:"Authentic wood-fired pizzas and italian delicacies.",
   km:"2.3 km",
   discount:true,
   textcolor:"text-orange-500",
   icon:<AiOutlineThunderbolt/>,
   price:"$$$$",
  Oprice:"$$",
  category : "Hotel",

},
{  
  id:3,
    title:"Sushi Master",
   location:"789 Harbor View,Waterfro",
   featured:false,
   image:pizza,
   rating:4,
   views:"423",
   content:"21 people viewed this today",
   desc:"Premium Japanese sushi and sashimi by expert chefs",
   km:"3.5 km",
   discount:false,
   textcolor:"text-blue-500",
   icon:<FaUserGroup/>,
   price:"$",
    Oprice:"$$$$",
    category : "HomeServices",

},
{  
    id:4,
    title:"Cafe Mocha",
   location:"22 Park Lane, Arts Distr",
   featured:false,
   image:pizza,
   rating:4.6,
   views:"861",
   content:"Popular choice",
   desc:"Cozy coffee shop with artisan brews and fresh pastries",
   km:"2.3 km",
   discount:false,
   textcolor:"text-green-500",
   icon:<FaArrowTrendUp/>,
   price:"$$",
   Oprice:"$",

},]
const filteredData = datas.filter(item => {
  if (search?.input) {
    const value = search.input.toLowerCase();

    const AllDetails =
      item.title.toLowerCase().includes(value) ||
      item.location.toLowerCase().includes(value) ||
      item.desc.toLowerCase().includes(value) ||
      item.content.toLowerCase().includes(value) ||
      item.price.toLowerCase().includes(value);

    if (!AllDetails) return false;
  }
  if (search?.locations) {
    const locationValue = search.locations.toLowerCase();
    if (!item.location.toLowerCase().includes(locationValue)) {
      return false;
    }
  }
  if (filterRating) {
  const ratingValue = Number(filterRating);

  if (Number(item.rating) < ratingValue) {
    return false;
  }
}
if(filterPrice){
  const priceValue=filterPrice
   if ((item.price.length) < priceValue.length) {
    return false;
  }
  console.log(filterPrice.length)
}

  return true;
});
  
  return (

    <div className='w-full flex '>
       <div className={`grid ${view==="grid"?" min-[1100px]:grid-cols-3  max-[1100px]:grid-cols-2 mx-auto max-sm:grid-cols-1 max-sm:w-[95%] max-sm:mx-auto  ":"lg:grid-cols-1 w-full md:m-4 sm:m-4 "}   gap-5`}>
    
      { 
      filteredData.length >0 ?(
        filteredData.map((items,index)=>{
        return(
          <div key={index} className=''>
          <div className='  rounded-xl shadow-md bg-white overflow-hidden flex-1 w-full  ' >
            <div className='bg-cover  h-55  hover:shadow-2xl "
 ' style={{backgroundImage:`url(${items.image})`}} onClick={()=>Navigate(`${routePath.app.restaurentservicecategory}/${items.id}`)}>
               <div className='w-[95%] mx-auto flex justify-between items-center text-xs'>
                 <div className='m-3' >
                    <p className={`${items.featured?"visible":"hidden"} mb-2  bg-linear-to-r from-amber-300  to-amber-500/50 rounded-lg  text-center px-2 py-0.5 flex items-center`}>
                      <span><BsStars/></span><span>Featured</span>
                      </p>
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
                <div className={`${items.discount ?"visible":"hidden"} flex justify-end mr-5  top-0`}>
                   <p className='bg-red-600 h-10 w-10 text-center  rounded-lg text-white  text-sm font-bold '>
                      <span className='block opacity-70 '>Save</span>
                      <span className='block  '>{items.percentage}</span>
                      
                    </p>
                </div>
                
            </div>
            <div className='w-[90%] mx-auto'>
            <div className='flex justify-between items-center mt-6 '>
                <h2 className='font-bold text-xl'>{items.title}</h2>
                <p className='bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs'>Restaurants</p>
            </div>
            <div className='flex justify-between bg-gray-300/50 py-1 px-2 rounded-lg items-center'>
              <div className='flex justify-between items-center gap-1.5'>
               <p className='bg-blue-950/90  px-3 py-1 text-white  rounded-lg text-sm'>{items.rating}</p>
              
                <p className="text-xs">
                  <span className="flex items-center gap-0.5 lg:text-lg pt-2">
                    <span className='flex items-center gap-0.5 text-yellow-300'><FaStar /><FaStar /><FaStar /><FaStar /></span><FaStar className='text-gray-100' />
                  </span>
    
                  <span className="block">{items.views}</span>
                  <span className="block">reviews</span>
                </p>
              </div>
                <p className='text-xs p-1 bg-green-300/60 gap-1 px-2 py-0.5 flex justify-center items-center  text-green-700 rounded-xl'>
                 <span><TfiMedallAlt /></span>
                 <span>Excellent</span>
                </p>
            </div>
            <div>
            <div>
               <p className={`${items.textcolor} my-3 flex items-center gap-1.5 text-sm`}>
                <span>{items.icon}</span>
                <span> {items.content}</span>
                
             </p>
            </div>
    
         <div className='text-gray-400 text-sm  '>
            <p className='mb-4 h-10'>{items.desc}</p>
            <div> 
              <div className='flex  items-center gap-1'>
                   <span className='text-orange-600'><GrLocation  /></span>
                  <span>{items.location}</span>
              </div>
                <div className='flex justify-between  items-center'>
                  <div className='flex  items-center gap-1'><GrLocationPin /><span>{items.km} away</span></div>
                <span className='text-orange-500  font-bold '>
                    <span className='mr-2 text-gray-400'>{items.price}</span><span className='text-lg'>{items.Oprice}</span>
        
              </span>        </div>
                <p className='border-b shadow-2xl border-gray-300 m-4'></p>
                
            </div>
         </div>
            </div>
    
            <div className="flex mb-4 gap-x-3 w-full">
              
             <div onClick={()=>Navigate(`${routePath.app.restaurentservicecategory}/call/:id`)}
              className="flex items-center cursor-pointer justify-center gap-x-1.5 flex-1 bg-white text-sm font-semibold px-5 md:py-1.5 lg:py-2 border-2 border-gray-200 rounded-xl">
                <LuPhone />
                <button className='max-md:text-xs min-md:text-sm cursor-pointer'>Call</button>
              </div>
            
              <div onClick={()=>Navigate(`${routePath.app.restaurentservicecategory}/availability `)}
               className=" flex-1 flex  items-center justify-center cursor-pointer  text-white bg-orange-500 px-5 md:py-1.5 lg:py-2 border-2 border-gray-200 rounded-xl">
                <button className='max-md:text-xs min-md:text-sm cursor-pointer  md:ml-0'>See Availability</button>
                
                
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
      })):( 
        <div className='ml-90 w-full mt-50'>
        <div className='flex flex-col items-center justify-center'>
                  <span className='text-4xl flex   justify-center mb-3 '><FaRegHeart /></span>
                  <p className='text-xl text-center'>No Restaurent found</p>
                  <p className='text-sm text-center'>Try adjusting your filters or search</p>
              </div>
        </div>)
      
      } 

     
       
      </div>
      </div>
  
   
  )
}

export default RestaurantBuisnessCard