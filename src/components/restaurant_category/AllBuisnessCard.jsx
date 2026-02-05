import React, { useContext } from "react";
import { LuPhone } from 'react-icons/lu'
import pizza from "@/assets/restaurant_overview_page/all_buisness_card/pizza1.jpeg"
import { TfiMedallAlt } from "react-icons/tfi";
import { MdOutlineVerified } from "react-icons/md";
import { CiLocationOn, CiSearch, CiStar } from "react-icons/ci";
import { GrLocationPin } from "react-icons/gr";
import { BsStars } from "react-icons/bs";
import { GoClock } from "react-icons/go";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { PiDotOutlineFill } from "react-icons/pi";
import { GrLocation } from "react-icons/gr";
import { FaUserGroup } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import { useNavigate, } from "react-router-dom";
import { RestaurantContext } from "@/pages/app/service_management/restuarant_category/RestaurantContext";


const AllBuisnessCard = ({ icon,   grid }) => {
  const navigate = useNavigate()
const {minRating,minPrice ,search,} =useContext(RestaurantContext)
  console.log("minprice", minPrice)
  console.log(search, "search")
  const data = [{
    id: 0,
    title: "The Grand Palace Restaurant",
    location: "123 Main Street,Downtown",
    image: pizza,
    featured: true,
    rating: 4.5,
    percentage: "28%",
    views: "234",
    content: "Popular choice",
    desc: "Fine dining experience with authentic indian cuisine and modern ambiance",
    km: "1.2km",
    discount: true,
    icon: <FaArrowTrendUp />,
    price: "$$$$$$",
    cprice: "$",

  },
  {
    id: 1,
    title: "Pizza Paradise",
    location: "45 College Street,University Dist",
    featured: true,
    image: pizza,
    rating: 4.7,
    percentage: "20%",
    views: "567",
    content: "Quick response time",
    desc: "Authentic wood-fired pizzas and italian delicacies.",
    km: "2.3 km",
    discount: true,
    icon: <AiOutlineThunderbolt />,
    price: "$$$$",
    cprice: "$$",

  },
  {
    id: 2,
    title: "Sushi Master",
    location: "789 Harbor View,Waterfro",
    featured: false,
    image: pizza,
    rating: 4.9,
    views: "423",
    content: "21 people viewed this today",
    desc: "Premium Japanese sushi and sashimi by expert chefs",
    km: "3.5 km",
    discount: false,
    icon: <FaUserGroup />,
    price: "",
    cprice: "$$$$",

  },
  {
    id: 3,
    title: "Cafe Mocha",
    location: "22 Park Lane, Arts Distr",
    featured: false,
    image: pizza,
    rating: 3.6,
    views: "861",
    content: "Popular choice",
    desc: "Cozy coffee shop with artisan brews and fresh pastries",
    km: "2.3 km",
    discount: false,
    icon: <FaArrowTrendUp />,
    price: "$$",
    cprice: "$",

  }]
  return (

    <>
      <div className={`max-xl:w-[140%] w-full  rounded-2xl  gap-5 m-4 mt-4  shadow-lg   overflow-hidden`}>



        <div className={`grid  gap-4  ${grid === "grid" ? " grid grid-cols-3 lg:w-[70%] max-lg:w-[70%]   max-[810px]:grid-cols-2  " : "grid grid-cols-1"}`}>
          {data
            .filter((items) =>



              items.title.toLowerCase().includes(icon.toLowerCase()) ||

              items.rating.toString().includes(icon) ||
              items.location.toLowerCase().includes(icon.toLowerCase()) ||
              items.content.toLowerCase().includes(icon.toLowerCase()) ||
              items.desc.toLowerCase().includes(icon.toLowerCase()) ||


              "")

            .filter((items) => (items.rating) >= (minRating))
            .filter((items) => items.price.length >= minPrice)
            .map((items, index) => {
              return (
                <div key={index}>

                  <div className=' rounded-xl shadow-md bg-white mb-4  overflow-hidden mt-2 flex-1 '>

                    <div className="w-full" >
                      <img

                        src={items.image}
                        alt={items.title}
                        className='bg-cover  h-75 w-full '
                        onClick={() => navigate(`/OverView`)} />
                      <div className='   flex justify-between items-center text-xs'>
                        <div className='m-3 -mt-130' >
                          <p className={` ${items.featured ? "visible" : "hidden"} mb-2  bg-gradient-to-r from-amber-300  to-amber-500/50 rounded-lg  text-center px-2 py-0.5 flex items-center`}>
                            <span><BsStars /></span><span>Featured</span></p>
                          <p className="flex items-center space-x-1 text-center px-2 py-0.5  bg-blue-500 text-white text-xs  rounded-lg">
                            <MdOutlineVerified className="text-xs" />
                            <span>verified</span>
                          </p>
                        </div>
                        <div className={`-mt-130`}>
                          <p className='bg-green-500 flex items-center gap-2 text-white text-center px-2 py-0.5 rounded-lg'>
                            <span><GoClock /></span><span>Open Now</span></p>
                        </div>
                      </div>
                      <div className={`${items.discount ? "visible" : "hidden"} flex justify-end mr-5  top-0`} >
                        <p className='bg-red-600 h-10 w-10 text-center -mt-60 rounded-lg text-white  text-xs '>
                          <span className='block opacity-70 '>Save</span>
                          <span className='block '>{items.percentage}</span>
                        </p>
                      </div>

                    </div>
                    <div className='w-[90%] mx-auto'>
                      <div className='flex justify-between items-center mt-6 '>
                        <h2 className='font-bold text-xl '> {items.title}</h2>
                        <p className='bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs'>Restaurants</p>
                      </div>
                      <div className='flex justify-between bg-gray-300/50 py-1 px-2 rounded-lg items-center'>
                        <div className='flex justify-between items-center gap-1.5'>
                          <p className='bg-blue-950/90  px-3 py-1 text-white  rounded-lg text-sm'>{items.rating}</p>

                          <p className="text-xs">
                            <span className="flex items-center gap-0.5 text-lg pt-2">
                              <span className='flex items-center gap-0.5 text-yellow-300'><FaStar /><FaStar /><FaStar /><FaStar /></span><FaStar className='text-gray-100' />
                            </span>

                            <span className="block">{items.views}</span>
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
                            <span>{items.icon}</span>
                            <span> {items.content}</span>

                          </p>
                        </div>

                        <div className='text-gray-400 text-sm'>
                          <p className='mb-4'>
                            {items.desc}</p>
                          <div>
                            <div className='flex  items-center gap-1'>
                              <span className='text-orange-600'><GrLocation /></span>
                              <span>{items.location}</span>
                            </div>
                            <div className='flex justify-between  items-center'>
                              <div className='flex  items-center gap-1'><GrLocationPin /><span>{items.km}</span></div>
                              <span className='text-orange-500 font-bold'><span className='mr-2 text-orange-400'>{items.price}</span>
                                <span className='block text-gray-400'>{items.cprice}</span></span>
                            </div>
                            <p className='border-b shadow-2xl border-gray-300 m-4'></p>

                          </div>
                        </div>
                      </div>

                      <div className="flex mb-4 gap-x-3 w-full">

                        <div className="flex items-center justify-center gap-x-1.5 flex-1 bg-white text-sm 
         font-semibold px-5 py-2 border-2 border-gray-200 rounded-xl"
                          onClick={() => navigate("/call")}>
                          <LuPhone
                          />
                          <button
                          >Call</button>
                        </div>

                        <div className=" flex-1 text-white bg-orange-500 px-5 py-2 border-2 border-gray-200 rounded-xl"
                          onClick={() => navigate("/seeAvailability")}
                        >
                          <button>See Availability</button>


                        </div>

                      </div>
                      <div className='text-green-500  bg-green-300/40 p-1.5 mb-2 rounded-lg text-sm  text-center'>
                        <p className='flex items-center justify-center ' >
                          <span><MdOutlineVerified className="text-xs mr-2" /></span>
                          <span>Verified Business</span>
                          <span className=' text-lg  text-green-500 '><PiDotOutlineFill /></span>
                          <span>Secure Booking</span>
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

              )

            })}

        </div>

      </div>

    </>




  )
}

export default AllBuisnessCard