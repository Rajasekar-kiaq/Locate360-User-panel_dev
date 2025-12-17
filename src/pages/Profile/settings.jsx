import { LuBuilding2 } from "react-icons/lu";
import { VscBellDot } from "react-icons/vsc";
import { CiLogin } from "react-icons/ci";
import { FaHeart, FaRegStar, FaRegHeart } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineCalendarToday, MdOutlineLoyalty } from "react-icons/md";
import { FiUser } from "react-icons/fi";
import { FaRegEdit } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoShieldOutline } from "react-icons/io5";
import { MdOutlineContactSupport } from "react-icons/md";
import { BiSolidMedal } from "react-icons/bi";
import { GiMedalSkull } from "react-icons/gi";
import { GoVerified } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SettingsReview(){
    const navigate = useNavigate()
      const [Name, setName] = useState("John Doe")
  const [Email, setEmail] = useState("johndoe@gmail.com")
  const [isGoldmember, setGoldmember] = useState(true)
  const [isVerified, setVerified] = useState(true)
  const [Prime, setPrime] = useState(true)

  const initials = Name .split(" ") .map(word => word[0]) .join("") .toUpperCase()

    return(
        <>
        <div className="p-2 mt-10 shadow-md flex gap-3 px-8 ">
            <div className="rounded-full w-10 h-10  bg-linear-to-r from-gray-900 to-gray-800 flex justify-center ">
                <LuBuilding2 className="mt-2 w-5 h-5 text-white"/>

            </div>
                <div className="font-bold text-2xl mt-1 text-gray-600">Locate360</div>


            <div className="absolute right-10 flex gap-6">

                <div className=" mt-3"><VscBellDot className="w-5 h-5 text-red-500" /></div>
                <button className="p-2 rounded-2xl shadow-md flex gap-2" onClick={()=>navigate("/LogoutPage")}><CiLogin className="mt-1" />Logout</button>
            </div>

        </div>
         <div className="w-full bg-white p-3 rounded"> 

      <div className='w-full bg-linear-to-r from-black  to-gray-800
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
   

          <div className='flex items-center absolute right-4 rounded-full border border-black
     text-black
     p-3 bg-gray-100  gap-2 m-2' onClick={()=>navigate('/EditProfilePage')}>
            <span><FaRegEdit  /></span>
            <span className='font-medium'> Edit Profile</span>
          </div>

        </div>

      </div>
    </div>


        <div className="flex flex-col lg:flex-row mt-5 gap-8 p-4">
                <button className="rounded-2xl shadow-xl p-6 w-70 ml-4" onClick={()=>navigate("/TotalBookings")}>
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

                <button className="rounded-2xl shadow-xl p-6 w-70 ml-4" onClick={()=>navigate('/PreviousVisits')}>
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

            <div className="p-4">

            <div className=" flex rounded-2xl mt-20  ml-4 bg-white shadow-sm gap-5">
                <button className="rounded-2xl w-50 h-7 ml-6 flex gap-3 justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/Overview')}><FaArrowTrendUp className="mt-1" /> Overview</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer" onClick={()=>navigate('/Bookings')}><MdOutlineCalendarToday className="mt-1" />Bookings</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer " onClick={()=>navigate('/Saved')}><FaRegHeart  className="mt-1" />Saved</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3  justify-center hover:bg-gray-100 cursor-pointer " onClick={()=>navigate('/Reviews')}><FaRegStar className="mt-1"/>Reviews</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer bg-linear-to-r from-gray-900 to-gray-800 text-white" onClick={()=>navigate('/Settings')}><IoSettingsOutline className="mt-1"/>Settings</button>

            </div>
            </div>

            <div className="text-3xl font-bold px-9 mt-4">Account Settings</div>


            <div className="flex gap-8 mt-5 px-8 mb-5">

            <div className="p-3 w-150 rounded-2xl shadow-md ">
                <div className="flex gap-2 px-6 mt-2">
                    <div><FiUser className="mt-2 w-5 h-5" /></div>
                    <div className="font-bold text-2xl">Profile Information</div>
                </div>
                <div className="px-6 mt-4 ">

                    <div>Full Name</div>
                    <div className="text-gray-500">{Name}</div>

                    <div className="mt-3">Email</div>
                    <div className="text-gray-500">{Email}</div>


                    {Prime && (

                        <div className="mt-3">Prime</div>   
                    )}

                    <button className="mt-3 w-full cursor-pointer p-1 hover:shadow-2xl border border-gray-400 flex gap-2 rounded-2xl justify-center " onClick={()=>navigate("/EditProfilePage")}><FaRegEdit className="mt-1"/><div>Edit Profile</div></button>
                </div>

            </div>

              <div className="p-3 w-150 rounded-2xl shadow-md ">
                <div className="flex gap-2 px-6 mt-2">
                    <div><IoMdNotificationsOutline className="mt-2 w-5 h-5" /></div>
                    <div className="font-bold text-2xl">Notifications</div>
                </div>
                <div className=" mt-4 flex flex-col items-start relative ">

                    <button className="px-6 cursor-poiter hover:underline" onClick={()=>navigate("/EmailNotification")}>Email Notifications</button>
                    <button className="mt-3 px-6 cursor-pointer hover:underline" onClick={()=>navigate("/SmsAlerts")}>SMS Alerts</button>
                    <button className="mt-3 px-6 cursor-pointer hover:underline" onClick={()=>navigate('/PushNotification')}>Push Notification</button>

                </div>

            </div>


            </div>

             <div className="flex gap-8 mt-5 px-8">

            <div className="p-6 w-150 rounded-2xl shadow-md ">
                <div className="flex gap-2 px-6 mt-2">
                    <div><IoShieldOutline  className="mt-2 w-5 h-5" /></div>
                    <div className="font-bold text-2xl">Security</div>
                </div>
                <div className="px-6 mt-4 ">

                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border border-gray-400 rounded-2xl ">
                        <div className="text-left ml-4" onClick={()=>navigate("/ChangePassword")}>Change Password</div></button>
                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border border-gray-400  rounded-2xl ">
                        <div className="text-left ml-4" onClick={()=>navigate("/TwoFactorAuth")}>Two-Factor Authentication</div></button>

                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border border-gray-400 rounded-2xl ">
                        <div className="text-left ml-4" onClick={()=>navigate("/PrivacySettings")}>Privacy Settings</div></button>
                </div>

            </div>

             
            <div className="p-6 w-150 rounded-2xl shadow-md ">
                <div className="flex gap-2 px-6 mt-2">
                    <div><MdOutlineContactSupport  className="mt-2 w-5 h-5" /></div>
                    <div className="font-bold text-2xl">Support</div>
                </div>
                <div className="px-6 mt-4 ">

                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border border-gray-400 rounded-2xl ">
                        <div className="text-left ml-4" onClick={()=>navigate("/ContactSupport")}>Help Center</div></button>
                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border border-gray-400 rounded-2xl ">
                        <div className="text-left ml-4" onClick={()=>navigate("/ContactSupport")}>Contact Support</div></button>

                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border border-gray-400  rounded-2xl ">
                        <div className="text-left ml-4 text-red-500" onClick={()=>alert("Are you sure to delete this Account")}>Delete Account</div></button>
                </div>

            </div>


            </div>
        </>
    )
}

export default SettingsReview;