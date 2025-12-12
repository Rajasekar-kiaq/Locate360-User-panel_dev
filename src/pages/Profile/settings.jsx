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

function SettingsReview(){
    return(
        <>
        <div className="p-2 mt-10 shadow-md flex gap-3 px-8 ">
            <div className="rounded-full w-10 h-10  bg-gradient-to-r from-gray-900 to-white flex justify-center ">
                <LuBuilding2 className="mt-2 w-5 h-5 text-white"/>

            </div>
                <div className="font-bold text-2xl mt-1 bg-gradient-to-r from-gray-800 to-white bg-clip-text text-transparent">LocalFind</div>


            <div className="absolute right-10 flex gap-6">

                <div className=" mt-3"><VscBellDot className="w-5 h-5 text-red-500" /></div>
                <button className="p-2 rounded-2xl shadow-md flex gap-2"><CiLogin className="mt-1" />Logout</button>
            </div>

        </div>
         <div className="w-full bg-white p-3 rounded"> 

      <div className='w-full bg-gradient-to-r from-black via-gray-800 to-gray-300
      text-white rounded py-16 px-6  flex '>

        

        <div className="w-20 h-20 border-4 border-white rounded-full
      flex items-center justify-center text-2xl font-bold mr-4">
          JD
        </div>

        <div className='flex flex-col relative'>
              <h1 className='text-4xl font-semibold'>
            Welcome back, John Doe!
          </h1>

          <div className='text-sm text-gray-200  absolute mt-11'>
            johndoe@gmail.com</div>
                   

          <div className="flex items-center gap-3 absolute mt-25">
            <div className="bg-white/20 border border-white px-2 py-1 
          rounded flex items-center">
              <BiSolidMedal size={18} /></div>

            <div className="bg-white/20 border border-white px-3 py-1 
          rounded flex items-center gap-2 text-xs">
              <GiMedalSkull size={16} />
              Gold Member  </div>
          </div>
        </div>

        <p className='flex items-center gap-2 rounded bg-white/20 border border-white w-fit
            px-2  mb-12 relative top-1 left-5 '>
          <span className='flex'><GoVerified /></span>
          <span className='text-xs'>Verified</span>
        </p>

        <div className='flex items-center gap-4'>
          <div className='w-8 h-8 rounded-full border-2 border-white
        flex items-center justify-center bg-white text-black absolute right-40 '><FaRegEdit /></div>

          <div className='flex items-center absolute right-4 rounded-full border border-black
     text-white bg-gradient-to-r from-black/75 via-gray-800 to-gray-300
    text-white px-3 bg-black-500  gap-2 m-2' >
            <span><FaRegEdit  /></span>
            <span className='font-medium'> Edit Profile</span>
          </div>

        </div>

      </div>
    </div>


        <div className="flex flex-col lg:flex-row mt-5 gap-8 p-4">
                <div className="rounded-2xl shadow-xl p-6 w-70 ml-4">
                    <div className="flex  gap-4">
                        <div className="rounded-2xl p-3 bg-blue-200"><MdOutlineCalendarToday className="text-blue-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">5</div>
                        <div className="mt-2">Total Bookings</div>

                </div>

               <div className="rounded-2xl shadow-xl p-6 w-70 ml-4">
                    <div className="flex gap-4">
                        <div className="rounded-2xl p-3 bg-red-200"><FaHeart className="text-red-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">6</div>
                        <div className="mt-2">Saved Places</div>

                </div>

                <div className="rounded-2xl shadow-xl p-6 w-70 ml-4">
                    <div className="flex gap-4">
                        <div className="rounded-2xl p-3 bg-yellow-200"><FaRegStar  className="text-yellow-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">0</div>
                        <div className="mt-2">Previous Visits</div>

                </div>

                 <div className="rounded-2xl shadow-xl p-6 w-70 ml-4">
                    <div className="flex gap-4">
                        <div className="rounded-2xl p-3 bg-purple-200"><MdOutlineLoyalty  className="text-purple-500"/></div>
                        <div className="relative left-30 mt-4"><FaArrowTrendUp className="w-6 h-5 text-green-500"/></div>
                    </div>
                        <div className="font-bold mt-3 text-2xl">1,250</div>
                        <div className="mt-2">Loyalty Policies</div>

                </div>                      
            </div>

            <div className="p-4">

            <div className=" flex rounded-2xl mt-20  ml-4 bg-white shadow-sm gap-5">
                <button className="rounded-2xl w-50 h-7 ml-6 flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"><FaArrowTrendUp className="mt-1" /> Overview</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"><MdOutlineCalendarToday className="mt-1" />Bookings</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer "><FaRegHeart  className="mt-1" />Saved</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3  justify-center hover:bg-gray-100 cursor-pointer "><FaRegStar className="mt-1"/>Reviews</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer bg-gradient-to-r from-gray-900 to-white text-white"><IoSettingsOutline className="mt-1"/>Settings</button>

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
                    <div className="text-gray-500">John Doe</div>

                    <div className="mt-3">Email</div>
                    <div className="text-gray-500">john.doe@gmail.com</div>

                    <div className="mt-3">Prime</div>

                    <button className="mt-3 w-full cursor-pointer p-1 hover:shadow-2xl border-1 border-gray-400 flex gap-2 rounded-2xl justify-center"><FaRegEdit className="mt-1"/><div>Edit Profile</div></button>
                </div>

            </div>

              <div className="p-3 w-150 rounded-2xl shadow-md ">
                <div className="flex gap-2 px-6 mt-2">
                    <div><IoMdNotificationsOutline className="mt-2 w-5 h-5" /></div>
                    <div className="font-bold text-2xl">Notifications</div>
                </div>
                <div className="px-7 mt-4 ">

                    <div>Email Notifications</div>
                    <div className="mt-3">SMS Alerts</div>
                    <div className="mt-3">Push Notification</div>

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

                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border-1 border-gray-400 rounded-2xl ">
                        <div className="text-left ml-4">Change Password</div></button>
                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border-1 border-gray-400  rounded-2xl ">
                        <div className="text-left ml-4">Two-Factor Authentication</div></button>

                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border-1 border-gray-400 rounded-2xl ">
                        <div className="text-left ml-4">Privact Settings</div></button>
                </div>

            </div>

             
            <div className="p-6 w-150 rounded-2xl shadow-md ">
                <div className="flex gap-2 px-6 mt-2">
                    <div><MdOutlineContactSupport  className="mt-2 w-5 h-5" /></div>
                    <div className="font-bold text-2xl">Support</div>
                </div>
                <div className="px-6 mt-4 ">

                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border-1 border-gray-400 rounded-2xl ">
                        <div className="text-left ml-4">Help Center</div></button>
                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border-1 border-gray-400 rounded-2xl ">
                        <div className="text-left ml-4">Contact Support</div></button>

                    <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border-1 border-gray-400  rounded-2xl ">
                        <div className="text-left ml-4 text-red-500">Delete Account</div></button>
                </div>

            </div>


            </div>
        </>
    )
}

export default SettingsReview;