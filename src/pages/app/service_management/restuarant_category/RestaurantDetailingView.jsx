import React, { useState } from 'react'
import { IoIosArrowBack } from "react-icons/io"
import { CiFileOn } from "react-icons/ci"
import { CiHeart } from "react-icons/ci"
import { CiShare2 } from "react-icons/ci"
import HeroBannerSection from '../../../../components/restaurant_category/HeroBannerSection'
import MyEnquiries from '../../../../components/restaurant_category/MyEnquiries'
import { TbInfoSquareRounded } from "react-icons/tb";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { FaRegStar } from "react-icons/fa6"
import { LuMessageCircle } from "react-icons/lu";
import { FaRegThumbsUp } from "react-icons/fa";
import { CiFlag1 } from "react-icons/ci";
import { FaArrowTrendUp } from "react-icons/fa6";
import { useNavigate, } from 'react-router-dom'
import pizza from "@/assets/restaurant_overview_page/all_buisness_card/pizza1.jpeg"
import { AiOutlineThunderbolt } from "react-icons/ai";
import { FaUserGroup } from "react-icons/fa6";
import { BsStars } from "react-icons/bs";
import { MdOutlineVerified } from "react-icons/md";
import { GoClock } from "react-icons/go";
import { TfiMedallAlt } from "react-icons/tfi";
import { FaStar } from "react-icons/fa";
import { GrLocation } from "react-icons/gr";
import { GrLocationPin } from "react-icons/gr";
import { LuPhone } from 'react-icons/lu'
import { PiDotOutlineFill } from "react-icons/pi";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { TbWorld } from "react-icons/tb"
import { CiClock2 } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci"
import { CiInstagram } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";
import { CiLocationArrow1 } from "react-icons/ci"


const RestaurantDetailingView = () => {
  const [isSaved, setIsSaved] = useState("")
  const [category, setCategory] = useState("")
  const [comment, setComment] = useState("")
  const [value, setValue] = useState("")
  const [count, setCount] = useState(0)

  console.log("Comment", comment)
  const handleSavedClick = () => {
    setIsSaved(!isSaved)
  }
  const navigate = useNavigate()

  const handleCountClick = () => {
    setCount(count + 1)
  }


  const handleSend = () => {
    console.log(value)
    setValue("")
    setComment("")
  }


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
    id: 4,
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

  },
  {
    id: 2,
    title: "Pizza Paradise",
    location: "45 College St,University Dt",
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
    id: 3,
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
  ]


  const commentData = [{
    title: "John Doe",
    initial: "JD",
    date: "Nov 10,2025",
    star: "⭐⭐⭐⭐⭐",
    desc: "Subscribe to all",
    owner: true,
    titleOwner: true,
    Number: "5.0",
    ownerDesc: "Thank You for your wonderful review! We're thrilled you enjoyed your experienced with us. Looking forward to serving you again!",
  },
  {
    title: "John Doe",
    initial: "JD",
    date: "Nov 10,2025",
    star: "⭐⭐⭐⭐",
    desc: "Subscribe to all",
    titleOwner: false,
    Number: "4.0",
    owner: false,

  },

  ]
  const [selectedTitle, setSelectedTitle] = useState(data[0]);

  const similarCards = data.filter(items => items.title !== selectedTitle.title)
  const[showTextArea,setShowTextArea]=useState(false)
  const [enteredTextArea,setEnteredTextArea]=useState("")


 const ReviewAndRatings =[{
  title:"5",
  star:"⭐⭐⭐⭐⭐"
 },{
  title:"4",
  star:'⭐⭐⭐⭐',

 },{
  title:"3",
  star:"⭐⭐⭐",
 },{
  title:"2",
  star:"⭐⭐",
 },{
  title:1,
  star:"⭐"
 }]

 const handleEnterSubmit=()=>{
  console.log(enteredTextArea)

  //setEnteredTextArea("")
  setShowTextArea("")
 }

  return (
    <div className=' rounded-2xl shadow-lg bg-gray-white pb-2  '>

      <div>

        <div className='flex items-center justify-end p-2 lg:w-[95%] md:w-[95%] mx-auto bg-white m-2 md:ml-20  lg:ml-20 xl:ml-20 '>
          {/* <div className='ml-5'>
            <div className='flex gap-3 items-center font-bold cursor-pointer'
             onClick={() => navigate("/allservices/restaurentservicecategory/")}>
              <span
                className='text-2xl '><IoIosArrowBack /></span>
              <p className=''>Back to Results</p>
              <span className='w-10 h-10 text-2xl flex items-center justify-center bg-gray-300 border border-gray-500 text-gray-500 rounded-full'><CiFileOn /></span>
              <p className='lg:text-2xl md:text-sm'>Locate360</p>
            </div>
          </div> */}
          <div className='mr-15 flex gap-3 items-center bg-white text-2xl ' 
          >
            <button className={`flex items-center gap-1 shadow-lg cursor-pointer  rounded-2xl p-2  md:w-[60%] md:text-sm lg:w-[95%] lg:text-xl
                ${isSaved ? "bg-orange-600 text-white" : " "} `}
              onClick={handleSavedClick}
            >
              <span className='font-bold text-3xl  '><CiHeart /></span>
              <p>{isSaved ? "Saved" : "Save to Wishlist"}</p>
            </button>
            <button className='flex gap-2 items-center cursor-pointer rounded-2xl shadow-2xl p-2 md:text-xl'>
              <span><CiShare2 /></span>
              <p>Share</p>

            </button>
          </div>


        </div>


      </div >
      <div className='w-[95%] mx-auto -mt-2 relative'
      >
        <HeroBannerSection
          selectedTitle={selectedTitle}
          category={category}
          setCategory={setCategory} />

        <div className={`absolute top-0 left-[30%] md:w-[50%] `}
        >
          {category === "My Enquiries" && (
            <MyEnquiries
              category={category}
              setCategory={setCategory}
            />)}
        </div>
      </div>


      <div className='mt-5 bg-gray-white rounded-2xl w-[90%] mx-auto shadow-lg pb-3'>
        <div className='flex items-center gap-3 p-3 m-5'>
          <span className='text-2xl'><TbInfoSquareRounded /></span>
          <p className='font-bold text-2xl'>About this Buisness</p>
        </div>
        <p className='ml-7 -mt-5'>Fine dinng experience with authentic indian cuisine and modern ambiance</p>
        <p className='ml-7 mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus eos totam quos doloremque! Dolorum,
          explicabo ut! Tempore molestiae esse assumenda, ipsa magnam tempora blanditiis ratione sequi pariatur.</p>
      </div>


      <div className='mt-7 bg-gray-white rounded-2xl w-[90%] mx-auto shadow-lg pb-3'>
        <div className='flex items-center mt-3 gap-2 ml-7'>
          <span className='text-2xl'><MdOutlineVerifiedUser /></span>
          <p className='font-bold text-2xl'>Features and Animties</p>
        </div>


        <div className='flex items-center justify-between m-7 '>
          <div className='bg-gray-100 rounded-2xl shadow-lg w-[48%] flex items-center p-3 gap-4'>
            <span className='w-10 h-10 rounded-2xl bg-gray-300 text-black 
                  flex items-center justify-center'><MdOutlineVerifiedUser /></span>
            <p className='font-bold'>Parking</p>
          </div>

          <div className='bg-gray-100 rounded-2xl shadow-lg w-[48%] flex items-center p-3 gap-4'>
            <span className='w-10 h-10 rounded-2xl bg-gray-300 text-black 
                  flex items-center justify-center'><MdOutlineVerifiedUser /></span>
            <p className='font-bold'>WiFi</p>

          </div>
        </div>
        <div className='flex items-center justify-between m-7 '>
          <div className='bg-gray-100 rounded-2xl shadow-lg w-[48%] flex items-center p-3 gap-4'>
            <span className='w-10 h-10 rounded-2xl bg-gray-300 text-black 
                  flex items-center justify-center'><MdOutlineVerifiedUser /></span>
            <p className='font-bold'>Outdoor Seating</p>
          </div>

          <div className='bg-gray-100 rounded-2xl shadow-lg w-[48%] flex items-center p-3 gap-4'>
            <span className='w-10 h-10 rounded-2xl bg-gray-300 text-black 
                  flex items-center justify-center'><MdOutlineVerifiedUser /></span>
            <p className='font-bold'>WheelChair Accesssible</p>

          </div>


        </div>

      </div>

      <div className='mt-7 bg-gray-white rounded-2xl w-[90%] mx-auto p-3 m-5 shadow pb-3'>

        <div className='mt-5 ml-5 flex items-center justify-between'>
          <p className='text-2xl font-bold'> ⭐ Customer Reviews</p>
          <button className='font-bold border border-gray-200 rounded-2xl cursor-pointer p-2'onClick={()=>setShowTextArea(!showTextArea)}>Write a review</button>
        </div>

        <div className='mt-7 bg-blue-200 rounded-2xl w-[97%] mx-auto p-3 m-5 shadow-lg pb-3'>
          <div className='flex flex-col items-center'>
            <p className='font-bold text-3xl'>4.5</p>
            <p className='flex items-center font-bold text-2xl gap-1'>⭐⭐⭐⭐ <FaRegStar className="text-white text-2xl" /></p>
            <p className='text-gray-400'>Based on 234</p>
            <p className='text-gray-400'>reviews</p>
          </div>

          <div className='flex items-center justify-between  '>
            <h2 className='flex gap-1'>5 ⭐</h2>
            <div className='flex-1 bg-gray-400 h-2 rounded  '>
              <div className='bg-black h-2 rounded ' style={{ width: "70%" }}></div>
            </div>
            <p className='text-gray-400'>164</p>
          </div>

          <div className='flex items-center justify-between mt-3 '>
            <h2 className='flex gap-1'>4 ⭐</h2>
            <div className='flex-1 bg-gray-400 h-2 rounded  '>
              <div className='bg-black h-2 rounded ' style={{ width: "25%" }}></div>
            </div>
            <p className='text-gray-400'>47</p>
          </div>

          <div className='flex items-center justify-between mt-3 '>
            <h2 className='flex gap-1'>3 ⭐</h2>
            <div className='flex-1 bg-gray-400 h-2 rounded  '>
              <div className='bg-black h-2 rounded ' style={{ width: "16%" }}></div>
            </div>
            <p className='text-gray-400'>16</p>
          </div>

          <div className='flex items-center justify-between mt-3 '>
            <h2 className='flex gap-1'>2 ⭐</h2>
            <div className='flex-1 bg-gray-400 h-2 rounded  '>
              <div className='bg-black h-2 rounded ' style={{ width: "5%" }}></div>
            </div>
            <p className='text-gray-400'>5</p>
          </div>

          <div className='flex items-center justify-between mt-3 '>
            <h2 className='flex gap-1'>1 ⭐</h2>
            <div className='flex-1 bg-gray-400 h-2 rounded  '>
              <div className='bg-black h-2 rounded ' style={{ width: "2%" }}></div>
            </div>
            <p className='text-gray-400'>2</p>
          </div>
        </div>
{
  showTextArea && (
           
        <div className='w-[90%] mx-auto bg-gray-100 mt-3'>
            <input type="text-area" placeholder='Write a Review' onChange={(e)=>setEnteredTextArea(e.target.value)} className='w-full h-10 border px-5 border-gray-500'/>
            <div className='mt-3 font-bold flex items-center'>
              <p>Ratings:</p>{
                ReviewAndRatings.map((items,index)=>{
                  return(
                  <div key={index}>
             <p className='flex gap-5 px-10 '>
               <button className='flex items-center cursor-pointer hover:bg-gray-400 p-1 rounded' >
                <span className='text-2xl'>{items.title }</span>
                 <span onChange={(e)=>setEnteredTextArea(e.target.value)}>{items.star}</span>
                </button></p>
                  </div>
                )})
                
              }
                
      
            </div>
            <div className='flex justify-between mt-3 '>
              <button type="submit"className='bg-red-500 text-white hover:bg-red-700 rounded p-1 cursor-pointer'
              >Cancel</button>
              <button type='submit' className='bg-blue-500 text-white hover:bg-blue-700 rounded p-1 cursor-pointer'onClick={handleEnterSubmit}>Submit</button>
            </div>
          </div>

  )
}
 <div>
                 <span>{enteredTextArea}</span>
            </div>
                    
        <div className='mt-7 bg-gray-white rounded-2xl w-[full] mx-auto p-3 m-5 shadow-lg pb-3'>
          {commentData.map((items, index) => {
            return (
              <div key={index}>
                <div className='flex items-center gap-3 relative'>

                  <span className='w-10 h-10 flex items-center justify-center 
            bg-gray-200 border mt-2 border-gray-300 rounded-full'>
                    {items.initial}</span>
                  <div>
                    < p className='font-bold text-2xl'>{items.title}</p>
                    <p>{items.star} {items.date}</p>
                  </div>
                  <p className='absolute right-5 w-9 h-9 rounded-full  bg-green-300 flex items-center justify-center p-4 text-green-800
             '>
                    <span className='absolute  '>{items.Number}</span>
                  </p>

                </div>
                <p className='ml-14'>{items.desc}</p>

                <div className='flex gap-4 relative mt-3 ml-14'>
                  <div className=' flex items-center gap-2 '>
                    <button
                      onClick={handleCountClick}><FaRegThumbsUp /></button>
                    <p>HelpFul</p>
                    <button className='bg-gray-300 rounded-full w-7 h-7'>{count}</button>
                  </div>
                  <div className='flex gap-2'>
                    <span className='text-2xl'><LuMessageCircle /></span>
                    <button

                      onClick={() => setComment(!comment)}
                    >

                      Comment</button>
                    {comment && (
                      <div className='flex items-center relative'>
                        <input type="text" name="" id=""
                          value={value}
                          onChange={(e) => setValue(e.target.value)}
                          placeholder='Write a comment'
                          className='border border-gray-300 outline-0 '
                        />

                        <span className='text-2xl absolute right-0'
                          onClick={handleSend}><CiLocationArrow1 /></span>
                      </div>


                    )}

                  </div>
                  <div className='absolute right-5'><CiFlag1 /></div>
                </div>


                <div className={`${items.owner ? "visible" : "hidden"} mt-5 ml-14 mb-5 bg-gray-200 border border-gray-300 rounded-2xl p-3`}>

                  <div className='mt-2 flex items-center relative'>
                    <span className='font-bold w-10 h-10 flex items-center justify-center rounded-full
                    bg-gray-400'><LuMessageCircle /></span>
                    <p className='ml-5 font-bold'>Response From Buisness</p>
                    <p className={`absolute right-1  bg-linear-to-r from bg-red-500 to-blue-950 text-white rounded-lg p-1 ${items.titleOwner ? "visible" : "hidden"}`}>owner</p>
                  </div>
                  <p className='text-xs ml-3 mt-2'>{items.ownerDesc}</p>
                </div>



              </div>
            )
          })}
        </div>


        <div>
          <div className='ml-'>
            <div className='flex items-center gap-3 ml-5'>
              <span><FaArrowTrendUp /></span>
              <p className='font-bold text-2xl'>Similar Buisness</p>
            </div>
            <div className='grid grid-cols-3 gap-3 mx-auto mt-3'>
              {similarCards
                .map((items, index) => {
                  return (
                    <div key={index}>
                      <div className='  '>
                        <div className='lg:w-full  md:w-[98%] mx-auto  rounded-2xl  gap-5 m-4 mt-4 shadow-lg xl:h-[740px] lg:h-[750px] md:h-[760px]  overflow-hidden'>
                          <div className=' rounded-xl bg-white   mt-2  '>

                            <div className="" >
                              <img

                                src={items.image}
                                alt={items.title}
                                className='bg-cover rounded-2xl  cursor-pointer h-75  '
                                onClick={() => setSelectedTitle(items)} />
                              <div className='   flex justify-between items-center text-xs'>
                                <div className='m-3 -mt-130' >
                                  <p className={` ${items.featured ? "visible" : "hidden"} mb-2  bg-linear-to-r from-amber-300  to-amber-500/50 rounded-lg  text-center px-2 py-0.5 flex items-center`}>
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
                                <h2 className='font-bold  md:text-xs lg:text-xl lg:h-[60px] md:h-[50px] xl:text-xl'> {items.title}</h2>
                                <p className='bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs'>Restaurants</p>
                              </div>
                              <div className='flex justify-between bg-gray-300/50 py-1 px-2 rounded-lg items-center '>
                                <div className='flex justify-between items-center gap-1.5  lg:w-[40%] md:w-[60%]'>
                                  <p className='bg-blue-950/90  px-3 py-1 text-white  rounded-lg text-sm'>{items.rating}</p>

                                  <p className="text-xs">
                                    <span className="flex items-center gap-0.5 text-lg pt-2">
                                      <span className='flex items-center gap-0.5 text-yellow-300 md:text-xs lg:text-sm'><FaStar /><FaStar /><FaStar /><FaStar /></span><FaStar className='text-gray-100' />
                                    </span>

                                    <span className="block">{items.views}</span>
                                    <span className="block">reviews</span>
                                  </p>
                                </div>
                                <div>
                                  <p className='text-xs p-1 bg-green-300/60 gap-1 md:px-2 md:py-1 lg:px-1 lg:py-1 lg:mt-6 md:mt-8 flex justify-center items-center  text-green-700 rounded-xl'>
                                    <span  className='lg:text-xl'><TfiMedallAlt /></span>
                                    <span className='lg:text-sm md:text-xs '>Excellent</span>
                                  </p>
                                </div>
                              </div>
                              <div>
                                <div>
                                  <p className='text-green-500 my-3 flex items-center gap-1.5 lg:text-sm md:text-xs'>
                                    <span>{items.icon}</span>
                                    <span> {items.content}</span>

                                  </p>
                                </div>

                                <div className='text-gray-400 lg:text-sm md:text-xs '>
                                  <p className='mb-4  xl:h-[20px] lg:h-[30px] md:h-[40px] '>
                                    {items.desc}</p>
                                  <div>
                                    <div className='flex  items-center gap-1'>
                                      <span className='text-orange-600'><GrLocation /></span>
                                      <span className='md:text-sm'>{items.location}</span>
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

                              <div className="flex mb-4 gap-x-1 w-full ">

                                <div className="flex items-center justify-center gap-x-1 flex-1 bg-white text-sm 
                           font-semibold px-3 lg:py-2 md:py-1 border-2 border-gray-200 rounded-xl cursor-pointer"
                                  onClick={() => navigate("/call")}>
                                  <LuPhone
                                  />
                                  <button
                                  >Call</button>
                                </div>

                                <div className=" flex-1 flex items-center justify-center text-white bg-orange-500  px-2 lg:w-50 md:w-20  lg:text-sm md:text-xs lg:py-2 md:py-1 border-2 border-gray-200 rounded-xl"
                                  onClick={() => navigate("/seeAvailability")}
                                >
                                  <button className='cursor-pointer'>See Availability</button>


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

                      </div>
                    </div>

                  )

                })}

            </div>

          </div>


          <div className='bg-gray-white mt-5 ml-5 pb-3 rounded-2xl  w-[90%] p-3 mx-auto'>
            <div className='  ml-5'>
              <div className='flex items-center gap-3'>
                <span className='text-2xl'>< LuPhone /></span>
                <h3 className='font-bold text-2xl'>Contact Information</h3>
              </div>

              <div className='ml-5 mt-5'>
                <div className='flex gap-3'>
                  <span className='font-bold text-2xl'>< LuPhone /></span>
                  <span className='-mt-1'>Phone <span className='block font-bold'>+ 1234-567-8900</span></span>
                </div>
                <div className=' mt-5'>
                  <div className='flex gap-3'>
                    <span className='font-bold text-2xl'>< GrLocation /></span>
                    <span className='-mt-1'>Address <span className='block font-bold'>123 MainStreet, Downtown</span></span>
                  </div>
                </div>
                <div className=' mt-5'>
                  <div className='flex gap-3'>
                    <span className='font-bold text-2xl'><TbWorld /></span>
                    <span className=' '>Website <span className=' font-bold flex items-center'>visit website<FaArrowUpRightFromSquare /></span></span>
                  </div>

                </div>
              </div>


              <div className='flex-1 bg-gray-200 h-1 w-full mx-auto rounded  mt-3'>
              </div>

              <div className='mt-4'>
                <div className='flex items-center- gap-2 '>
                  <span className='text-3xl '><CiClock2 /></span>
                  <p className='text-2xl font-bold'>Buisness Hours</p>
                </div>

                <div className='mt-3 flex items-center justify-between  hover:bg-gray-300 rounded-full p-2 hover:font-bold'>
                  <p className=''>Monday</p>
                  <p>10.00 AM to 10.00 PM</p>
                </div>

                <div className='mt-3 flex items-center justify-between  hover:bg-gray-300 rounded-full p-2  hover:font-bold'>
                  <p className=''>Tuesday</p>
                  <p>10.00 AM to 10.00 PM</p>
                </div>

                <div className='mt-3 flex items-center justify-between  hover:bg-gray-300 rounded-full p-2  hover:font-bold'>
                  <p className=''>Wednesday</p>
                  <p>10.00 AM to 10.00 PM</p>
                </div>

                <div className='mt-3 flex items-center justify-between  hover:bg-gray-300 rounded-full p-2  hover:font-bold'>
                  <p className=''>Thursday</p>
                  <p>10.00 AM to 10.00 PM</p>
                </div>

                <div className='mt-3 flex items-center justify-between  hover:bg-gray-300 rounded-full p-2  hover:font-bold'>
                  <p className=''>Friday</p>
                  <p>10.00 AM to 11.00 PM</p>
                </div>

                <div className='mt-3 flex items-center justify-between  hover:bg-gray-300 rounded-full p-2  hover:font-bold'>
                  <p className=''>Saturday</p>
                  <p>10.00 AM to 11.00 PM</p>
                </div>

                <div className='mt-3 flex items-center justify-between  hover:bg-gray-300 rounded-full p-2  hover:font-bold'>
                  <p className=''>Sunday</p>
                  <p>10.00 AM to 09.00 PM</p>
                </div>
              </div>

              <div className='flex-1 bg-gray-200 h-1 w-[98%] mx-auto rounded  mt-3'>
              </div>

              <div className='mt-4'>
                <h3 className='font-bold '>Follow Us</h3>
                <div className='flex gap-2 mt-3'>
                  <button className='w-10 h-10 flex items-center justify-center 
                          rounded-full bg-gray-100 border border-gray-300'
                    onClick={() => navigate("https://www.facebook.com/")}>
                    <CiFacebook />
                  </button>
                  <button className='w-10 h-10 flex items-center justify-center 
                          rounded-full bg-gray-100 border border-gray-300'
                    onClick={() => navigate("https://x.com/")}>
                    <CiTwitter />
                  </button>
                  <button className='w-10 h-10 flex items-center justify-center 
                          rounded-full bg-gray-100 border border-gray-300'
                    onClick={() => navigate("https://www.instagram.com/accounts/login/?hl=en")}>
                    <CiInstagram />
                  </button>
                </div>
              </div>

            </div>



          </div>
        </div>
      </div>
    </div>


  )
}

export default RestaurantDetailingView