import React, { useEffect, useState } from 'react'
import pizza from '@/assets/restaurants_service_category/pizza2.jpeg'
import hotels from '@/assets/restaurants_service_category/hotels.jpg'
import home from '@/assets/restaurants_service_category/homeservices.jpg'
import auto from '@/assets/restaurants_service_category/autoservices.jpg'
import spa from '@/assets/restaurants_service_category/beauty&apa.jpg'
import constractors from '@/assets/restaurants_service_category/Contractors.jpg'
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaRegHeart} from "react-icons/fa";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { FaUserGroup } from "react-icons/fa6";
import { useNavigate, useParams } from 'react-router-dom';
import { routePath } from '@/routes/routePath';
import KQ_Card from '@/common/kq_components/KQ_Card';


const RestaurantBuisnessCard=({search,filterRating,filterPrice,view,clicked})=> {
 
const { params } = useParams(); 
  const navigate=useNavigate()
    const datas=[{
      id:1,
      value:'Restaurants',
    title:"The Grand",
   location:"123 Main Street,Downtown",
   image:pizza,
   featured:true,
   rating:4.7,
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
   value:'Restaurants',
    title:"Pizza Paradise",
   location:"45 College Street,University Dist",
   featured:true,
   image:pizza,
   rating:"4.3",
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
   value:'Restaurants',
    title:"Sushi Master",
   location:"789 Harbor View,Waterfro",
   featured:false,
   image:pizza,
   rating:4.3,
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
     value:'Hotels',
    title:"Royal Crown ",
   location:"22 Park Lane, Arts Distr",
   featured:false,
   image:hotels,
   rating:4.6,
   views:"751",
   content:"Popular choice",
   desc:"Royal Crown with artisan brews and fresh pastries",
   km:"4.3 km",
   discount:false,
   textcolor:"text-green-500",
   icon:<FaArrowTrendUp/>,
   price:"$$",
   Oprice:"$",

},{
     id:5,
      value:'Home Services',
    title:"Home Care Services",
   location:"123 Main Street,Downtown",
   image:home,
   featured:true,
   rating:4,
   percentage:"28%",
   views:"563",
   content:"Popular choice",
   desc:"Fine dining experience with authentic indian cuisine and modern ambiance",
   km:"0.4km",
   discount:true,
   textcolor:"text-green-500",
   icon:<FaArrowTrendUp/>,
   price:"$$$",
   Oprice:"$",

},
{  
  id:6,
   value:'Contractors',
    title:"Elite Contractors",
   location:"45 College Street,University Dist",
   featured:true,
   image:constractors,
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

},
{  
  id:7,
   value:"Auto Services",
    title:"Quick Fix Auto",
   location:"45 College Street,University Dist",
   featured:true,
   image:auto,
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

},{  
  id:8,
   value:"Beauty & Spa",
    title:"Style & Shine",
   location:"45 College Street,University Dist",
   featured:true,
   image:spa,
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

},{
      id:9,
      value:'Restaurants',
    title:"The Grand",
   location:"123 Main Street,Downtown",
   image:pizza,
   featured:true,
   rating:4.4,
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

},]
const filteredData = datas.filter(item => {
  if(clicked && item.value !== clicked){
    return false
  }
  if (search?.input) {
    const value = search.input.toLowerCase();

    const AllDetails =
      item.title.toLowerCase().includes(value) ||
      item.value.toLowerCase().includes(value)||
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
  // const ratingValue = Number(filterRating);

  if (Number(item.rating) < Number(filterRating)) {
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
  
const callClick = () => {
  navigate(`${routePath.app.restaurentservicecategory}/call/:id`)
}

const availabilityClick = () => {
  navigate(`${routePath.app.restaurentservicecategory}/availability `)
}

  return (

    
       <div className={`grid ${view==="grid"?" min-[1100px]:grid-cols-3 w-full  max-[1100px]:grid-cols-2 mx-auto max-sm:grid-cols-1 max-sm:w-[95%] max-sm:mx-auto ":"lg:grid-cols-1 w-full md:m-4 sm:m-4 "} gap-5`}>
    
      { 
      filteredData.length > 0 ?(
        filteredData.map((items,index)=>{
        return(
          <div key={index} className=''>
          <KQ_Card
          varient='RestaurantBusinessCard'
          image={items.image}
          onClick={()=>navigate(`${routePath.app.restaurentservicecategory}/${items.id}`)}
          featured={items.featured}
          discount={items.discount}
          category={items.value}
          percentage={items.percentage}
          title={items.title}
          rating={items.rating}
          views={items.views}
          txtcolor={items.textcolor}
          icon={items.icon}
          content={items.content}
          description={items.desc}
          location={items.location}
          km={items.km}
          price={items.price}
          Oprice={items.Oprice}
          callClick={callClick}
          availabilityClick={availabilityClick}

          
          />
          </div>
          
        )
      })):( 
        <div className='ml-80 w-full mt-18'>
        <div className='flex flex-col items-center justify-center'>
                  <span className='text-6xl flex   justify-center mb-3 '><FaRegHeart /></span>
                  <p className='text-2xl text-center'>No data found</p>
                  <p className='text-base p-2 text-center'>Try adjusting your filters or search</p>
              </div>
        </div>)
      
      } 

     
       
      </div>
      
  
   
  )
}

export default RestaurantBuisnessCard