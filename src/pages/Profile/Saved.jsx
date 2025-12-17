import { GiMedalSkull } from "react-icons/gi";
import { BiSolidMedal } from "react-icons/bi";
import { GoVerified } from "react-icons/go"
import { FaRegEdit } from "react-icons/fa"
import { FaHeart } from "react-icons/fa";
import { MdOutlineCalendarToday } from "react-icons/md";
import { FaRegStar } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { MdOutlineLoyalty } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { FiFilter } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import Imgh from '@assets/Images/hotel_interior.jpg'
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { CiLogin } from "react-icons/ci";
import { LuBuilding2 } from "react-icons/lu";
import { VscBellDot } from "react-icons/vsc";
import SavedPageCard from "./Components/Savedplaces";




function SavedProfile(){

    const navigate = useNavigate()

  const [Name, setName] = useState("John Doe")
  const [Email, setEmail] = useState("johndoe@gmail.com")
  const [isGoldmember, setGoldmember] = useState(true)
  const [isVerified, setVerified] = useState(true)

  const initials = Name .split(" ") .map(word => word[0]) .join("") .toUpperCase()

  const [Carddata, setCarddata]= useState([
     {
            id : 1,
            img : Imgh,
            name : "The Grand Palace Restraurant",
            star : "4.5",
            location : "Ahmedabad",
            km : " (3.2 kms)  ",

        },
         {
            id : 2,
            img : Imgh,
            name : "Pizza Paradise",
            star : "4.5",
            location : "Ahmedabad ",
            km : " (3.2 kms)"
        },
         {
            id : 3,
            img : Imgh,
            name : "Sushi Masters",
            star : "4.5",
            location : "Ahmedabad",
            km : "(3.2 kms) "

        },
         {
            id : 4,
            img : Imgh,
            name : "The Holiday Inn",
            star : "4.5",
            location : "Ahmedabad",
            km : "(3.2 kms)"

        },
         {
            id : 5,
            img : Imgh,
            name : "The Budget Stay",
            star : "4.5",
            location : "Ahmedabad",
            km : "(3.2 kms)"

        },
         {
            id : 6,
            img : Imgh,
            name : "Rest in Motel",
            star : "4.5",
            location : "Ahmedabad",
            km : "(3.2 kms)"
        }

  ])

    return(
        <>
                <div className="p-2 mt-10 shadow-md flex gap-3 px-8 ">
            <div className="rounded-full w-10 h-10  bg-linear-to-r from-gray-900 to-gray-800 flex justify-center ">
                <LuBuilding2 className="mt-2 w-5 h-5 text-white"/>

            </div>
                <div className="font-bold text-2xl mt-1 text-gray-600 ">Locate360</div>


            <div className="absolute right-10 flex gap-6">

                <div className=" mt-3"><VscBellDot className="w-5 h-5 text-red-500" /></div>
                <button className="p-2 rounded-2xl shadow-md flex gap-2" onClick={()=>navigate("/LogoutPage")}><CiLogin className="mt-1" />Logout</button>
            </div>

        </div>
         <div className="w-full bg-white p-3 rounded"> 

      <div className='w-full bg-linear-to-r from-black  to-gray-900
      text-white rounded py-16 px-6  flex '>

        

        <div className="w-20 h-20 border-4 border-white rounded-full
      flex items-center justify-center text-2xl font-bold mr-4">
          {initials}
        </div>

        <div className='flex flex-col relative'>
              <h1 className='text-4xl font-semibold'>
            Welcome back, {Name .toUpperCase()}
          </h1>

          <div className='text-sm text-gray-200  absolute mt-11'>
            {Email}</div>
                   
        {isGoldmember && (

          <div className="flex items-center gap-3 absolute mt-25">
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
     text-black bg-gray-200
     p-3 bg-black-500  gap-2 m-2' onClick={()=>navigate('/EditProfilePage')}>
            <span><FaRegEdit  /></span>
            <span className='font-medium'> Edit Profile</span>
          </button>

        </div>

      </div>
    </div>

        <div className="w-full rounded-2xl shadow-xl px-5">
            <div className="flex flex-col lg:flex-row mt-5 gap-8 p-4">
                <button className="rounded-2xl shadow-xl p-6 w-70 ml-4"  onClick={()=>navigate("/TotalBookings")}>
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

                <button className="rounded-2xl shadow-xl p-6 w-70 ml-4" onClick={()=>navigate("/PreviousVisites")}>
                    <div className="flex gap-4">
                        <div className="rounded-2xl p-3 bg-yellow-200"><FaRegStar  className="text-yellow-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">0</div>
                        <div className="mt-2">Previous Visits</div>

                </button>

                 <button className="rounded-2xl shadow-xl p-6 w-70 ml-4" onClick={()=>navigate("/LoyaltyPolicies")}>
                    <div className="flex gap-4">
                        <div className="rounded-2xl p-3 bg-purple-200"><MdOutlineLoyalty  className="text-purple-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">1,250</div>
                        <div className="mt-2">Loyalty Policies</div>

                </button>                      
            </div>

            <div className=" flex  rounded-2xl mt-20  ml-4 bg-white shadow-sm gap-5">
                <button className="rounded-2xl w-50 h-7 ml-6 flex gap-3 justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/Overview')}><FaArrowTrendUp className="mt-1" /> Overview</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"><MdOutlineCalendarToday className="mt-1" onClick={()=>navigate('/Bookings')} />Bookings</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center cursor-pointer bg-linear-to-r from-gray-900 to-gray-800 text-white"><FaRegHeart  className="mt-1" onClick={()=>navigate('/Saved')} />Saved</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3  justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/Reviews')}><FaRegStar className="mt-1"/>Reviews</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/Settings')}><IoSettingsOutline className="mt-1"/>Settings</button>

            </div>

            <div className="flex mt-10 px-5">

                <div className="font-bold text-2xl">Saved Places</div>
                <button className="w-max-w text-center absolute right-6 p-1 rounded-2xl  shadow-md flex gap-2 cursor-pointer " onClick={()=>navigate("/FilterPage")}><FiFilter className="mt-1.5" />Filter</button>
            </div>
            <div className="text-gray-500 px-5">6 Businessess Booked</div>


              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                {Carddata.map((saved)=>(
                    <SavedPageCard key={saved.id} value={saved}/>
                         
                )) }
            </div>
        </div>
        
        </>

    )
}
export default SavedProfile;