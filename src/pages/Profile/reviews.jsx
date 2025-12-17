import { LuBuilding2 } from "react-icons/lu";
import { VscBellDot } from "react-icons/vsc";
import { CiLogin } from "react-icons/ci";
import { FaHeart, FaRegStar, FaRegHeart, FaRegEdit } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineCalendarToday, MdOutlineLoyalty } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import { BiSolidMedal } from "react-icons/bi";
import { GiMedalSkull } from "react-icons/gi";
import { GoVerified } from "react-icons/go";
import {useNavigate } from "react-router-dom";
import SavedProfile from './Saved' 
import { useState } from "react";

function ReviewsProfile(){
  const navigate = useNavigate()

  const [Name, setName] = useState("John Doe")
  const [Email, setEmail] = useState("johndoe@gmail.com")
  const [isGoldmember, setGoldmember] = useState(true)
  const [isVerified, setVerified] = useState(true)

  const initials = Name .split(" ") .map(word => word[0]) .join("") .toUpperCase()

  const [Showreview,setShowreview] = useState(true)
  const [Reviewtext, setReviewtext] = useState("") 


    return(
        <>
        <div className="p-2 mt-5 shadow-md flex gap-3 px-6">
            <div className="rounded-full w-10 h-10  bg-linear-to-r from-gray-900 to-gray-800 flex justify-center ">
                <LuBuilding2 className="mt-2 w-5 h-5 text-white"/>

            </div>
                <div className="font-bold text-2xl mt-1 text-gray-600">Locate360</div>


            <div className="absolute right-10 flex gap-4">

                <div className=" mt-3"><VscBellDot className="w-5 h-5 text-red-500" /></div>
                <button className="p-2 rounded-2xl shadow-md flex gap-2 cursor-pointer "onClick={()=>navigate('/Logout')}><CiLogin className="mt-1" />Logout</button>
            </div>

        </div>
         <div className="w-full bg-white p-3 rounded"> 

      <div className='w-full bg-linear-to-r from-black to-gray-800
      text-white rounded py-16 px-6  flex '>

        

        <div className="w-20 h-20 border-4 border-white rounded-full
      flex items-center justify-center text-2xl font-bold mr-4">
          {initials}
        </div>

        <div className='flex flex-col relative'>
              <h1 className='text-3xl font-semibold'>
            Welcome back, {Name .toUpperCase()} 
          </h1>

          <div className='text-sm text-gray-200  absolute mt-11'>{Email}</div>
                   
        {isGoldmember && (

          <div className="flex items-center gap-3 absolute mt-25" >
            <div className="bg-white/20 border border-white px-2 py-1 
          rounded flex items-center">
              <BiSolidMedal size={18} /></div>

            <div className="bg-white/20 border border-white px-3 py-1 
          rounded flex items-center gap-2 text-xs">
              <GiMedalSkull size={16} />
              Gold Member  </div>
          </div>
        )}
        </div>

        {isVerified && (

          <div className='flex items-center gap-2 rounded bg-white/20 border border-white w-fit
              px-2  mb-12 relative top-1 left-5 '>
            <span className='flex'><GoVerified /></span>
            <span className='text-xs'>Verified</span>
          </div>
        )}

        <div className='flex items-center gap-4'>
          

          <button className='flex items-center absolute right-4 rounded-full border border-black
     bg-gray-100 p-3 text-black gap-2 m-2 cursor:pointer' onClick={()=>navigate('/EditProfilePage')}>
            <span ><FaRegEdit  /></span>
            <span className='font-medium'> Edit Profile</span>
          </button>

        </div>

      </div>
    </div>

        <div className="flex flex-col lg:flex-row mt-5 gap-8 p-4">
                <button className="rounded-2xl shadow-xl p-6 w-70 ml-4"  onClick={()=>navigate('/TotalBookings')}>
                    <div className="flex  gap-4">
                        <div className="rounded-2xl p-3 bg-blue-200"><MdOutlineCalendarToday className="text-blue-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">5</div>
                        <div className="mt-2">Total Bookings</div>

                </button>

               <button className="rounded-2xl shadow-xl p-6 w-70 ml-4" onClick={()=>navigate("/Saved")}>
                    <div className="flex gap-4">
                        <div className="rounded-2xl p-3 bg-red-200"><FaHeart className="text-red-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">6</div>
                        <div className="mt-2">Saved Places</div>

                </button>

                <button className="rounded-2xl shadow-xl p-6 w-70 ml-4" onClick={()=>navigate("/PreviousVisits")}>
                    <div className="flex gap-4">
                        <div className="rounded-2xl p-3 bg-yellow-200"><FaRegStar  className="text-yellow-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">0</div>
                        <div className="mt-2">Previous Visits</div>

                </button>

                 <button className="rounded-2xl shadow-xl p-6 w-70 ml-4" onClick={()=>navigate('/LoyaltyPolicies')}>
                    <div className="flex gap-4">
                        <div className="rounded-2xl p-3 bg-purple-200"><MdOutlineLoyalty  className="text-purple-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">1,250</div>
                        <div className="mt-2">Loyalty Policies</div>

                </button>                      
            </div>

            <div className="p-4">

            <div className=" flex rounded-2xl mt-20  ml-4 bg-white shadow-sm gap-5">
                <button className="rounded-2xl w-50 h-7 ml-6 flex gap-3 justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/Overview')}><FaArrowTrendUp className="mt-1" /> Overview</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer " onClick={()=>navigate('/Bookings')}><MdOutlineCalendarToday className="mt-1" />Bookings</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer " onClick={()=>navigate('/Saved')}><FaRegHeart  className="mt-1" />Saved</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3  justify-center hover:bg-gray-100 cursor-pointer bg-linear-to-r from-gray-900 to-gray-800 text-white" onClick={()=>navigate('/Reviews')}><FaRegStar className="mt-1"/>Reviews</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/Settings')}><IoSettingsOutline className="mt-1"/>Settings</button>

            </div>
            </div>

            <div className="flex p-3">
                <div className="font-bold text-3xl ml-6">My Reviews</div>
                <button className="p-2 max-w-max rounded-2xl shadow-md bg-linear-to-r from-gray-800 to-gray-700 absolute right-5 flex text-white gap-2"
                 onClick={()=>setShowreview(true)}><FaPlus className="text-white mt-1" />Write Review</button>

            </div>
            <div className="p-8">

            {Showreview && (
              <>
            <div className="mt-4 p-4 shadow-md rounded-xl ">
            <textarea placeholder="Type your reviews" className="w-full p-2 px-4 rounded border-none" value={Reviewtext}
             onChange={(e)=>setReviewtext(e.target.value)}></textarea>
            </div>
            <div className="flex justify-center items-center">

              <button onClick={()=>setShowreview(false)} className="mt-2 p-3 bg-linear-to-r from-gray-900 to-gray-800 text-white rounded-xl">Submit</button>
            </div>
              </>
            )}

            {Reviewtext && (
              <div className="mt-4 p-3 rounded shadow-md ">
                <div className="text-2xl font-bold mb-2">Reviews</div>
                {Reviewtext}</div>
            )}
            
            </div>

        </>
    )
}

export default ReviewsProfile;