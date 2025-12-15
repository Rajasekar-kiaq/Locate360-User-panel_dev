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




function SavedProfile(){
    return(
        <>
         <div className="w-full bg-white p-3 rounded"> 

      <div className='w-full bg-linear-to-r from-black via-gray-800 to-gray-300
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
     text-white bg-linear-to-r from-black/75 via-gray-800 to-gray-300
     px-3 bg-black-500  gap-2 m-2' >
            <span><FaRegEdit  /></span>
            <span className='font-medium'> Edit Profile</span>
          </div>

        </div>

      </div>
    </div>

        <div className="w-full rounded-2xl shadow-xl px-5">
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

            <div className=" flex  rounded-2xl mt-20  ml-4 bg-white shadow-sm gap-5">
                <button className="rounded-2xl w-50 h-7 ml-6 flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"><FaArrowTrendUp className="mt-1" /> Overview</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"><MdOutlineCalendarToday className="mt-1" />Bookings</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center cursor-pointer bg-linear-to-r from-gray-900 to-white text-white"><FaRegHeart  className="mt-1" />Saved</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3  justify-center hover:bg-gray-100 cursor-pointer"><FaRegStar className="mt-1"/>Reviews</button>
                <button className="rounded-2xl w-50 h-7 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"><IoSettingsOutline className="mt-1"/>Settings</button>

            </div>

            <div className="flex mt-10 px-5">

                <div className="font-bold text-2xl">Saved Places</div>
                <button className="w-max-w text-center absolute right-6 p-1 rounded-2xl  shadow-md flex gap-2 cursor-pointer"><FiFilter className="mt-1.5" />Filter</button>
            </div>
            <div className="text-gray-500 px-5">6 Businessess Booked</div>


            <div className="flex gap-7 ml-4 w-max-w">
                <div className="rounded-2xl px-5 mt-6 shadow-md p-5 w-full relative max-w-sm overflow-hidden hover:scale-95">
                    <div className=" h-50 w-max-w rounded-xl bg-no-repeat bg-cover bg-center" style={{backgroundImage:`url(${Imgh})`}} >
                        <button className="absolute top-6 right-6 w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer z-10">
                            <FaHeart className="text-red-500 w-5 h-5" />  
                        </button>
                    </div>
                    <div className="mt-10 font-bold text-xl">The Grand Palace Restraurant</div>
                    <div className="flex gap-3 mt-3">
                        <div className="flex text-yellow-400 mt-1"><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                        <div>4.5</div>
                    </div>
                    <div className="flex gap-3 mt-3">
                        <div>Ahmedabad</div>
                        <div>(3.2 kms)</div>
                    </div>
                    <button className=" mt-3 p-1 w-full text-center text-white rounded-3xl cursor-pointer bg-black">View Details</button>
                </div>

                <div className="rounded-2xl shadow-md px-5 mt-6  p-5 w-full relative max-w-sm overflow-hidden">
                    <div className=" h-50 w-max-w rounded-xl bg-no-repeat bg-cover bg-center" style={{backgroundImage:`url(${Imgh})`}} >
                        <button className="absolute top-6 right-6 w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer z-10">
                            <FaHeart className="text-red-500 w-5 h-5" />  
                        </button>
                    </div>
                    <div className="mt-10 font-bold text-xl">Pizza Paradise</div>
                    <div className="flex gap-3 mt-3">
                        <div className="flex text-yellow-400 mt-1"><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                        
                        <div>4.5</div>
                    </div>
                    <div className="flex gap-3 mt-3">
                        <div>Ahmedabad</div>
                        <div>(3.2 kms)</div>
                    </div>
                    <button className=" mt-3 p-1 w-full text-center text-white rounded-3xl cursor-pointer bg-black">View Details</button>
                </div>

              <div className="rounded-2xl shadow-md px-5 mt-6  p-5 w-full relative max-w-sm overflow-hidden">
                    <div className=" h-50 w-max-w rounded-xl bg-no-repeat bg-cover bg-center" style={{backgroundImage:`url(${Imgh})`}} >
                        <button className="absolute top-6 right-6 w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer z-10">
                            <FaHeart className="text-red-500 w-5 h-5" />  
                        </button>
                    </div>
                    <div className="mt-10 font-bold text-xl">Sushi Master</div>
                    <div className="flex gap-3 mt-3">
                        <div className="flex text-yellow-400 mt-1"><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                        
                        <div>4.5</div>
                    </div>
                    <div className="flex gap-3 mt-3">
                        <div>Ahmedabad</div>
                        <div>(3.2 kms)</div>
                    </div>
                    <button className=" mt-3 p-1 w-full text-center text-white rounded-3xl cursor-pointer bg-black">View Details</button>
                </div>

            </div>

             <div className="flex gap-6 ml-4 w-full">
               <div className="rounded-2xl shadow-md px-5 mt-6  p-5 w-full relative max-w-sm overflow-hidden">
                    <div className=" h-50 w-max-w rounded-xl bg-no-repeat bg-cover bg-center" style={{backgroundImage:`url(${Imgh})`}} >
                        <button className="absolute top-6 right-6 w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer z-10">
                            <FaHeart className="text-red-500 w-5 h-5" />  
                        </button>
                    </div>
                    <div className="mt-10 font-bold text-xl">Cafe Macha</div>
                    <div className="flex gap-3 mt-3">
                        <div className="flex text-yellow-400 mt-1"><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                        
                        <div>4.5</div>
                    </div>
                    <div className="flex gap-3 mt-3">
                        <div>Ahmedabad</div>
                        <div>(3.2 kms)</div>
                    </div>
                    <button className=" mt-3 p-1 w-full text-center text-white rounded-3xl cursor-pointer bg-black">View Details</button>
                </div>

                <div className="rounded-2xl shadow-md px-5 mt-6  p-5 w-full relative max-w-sm overflow-hidden">
                    <div className=" h-50 w-max-w rounded-xl bg-no-repeat bg-cover bg-center" style={{backgroundImage:`url(${Imgh})`}} >
                        <button className="absolute top-6 right-6 w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer z-10">
                            <FaHeart className="text-red-500 w-5 h-5" />  
                        </button>
                    </div>
                    <div className="mt-10 font-bold text-xl">Luxury Stay Hotel</div>
                    <div className="flex gap-3 mt-3">
                        <div className="flex text-yellow-400 mt-1"><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                        
                        <div>4.5</div>
                    </div>
                    <div className="flex gap-3 mt-3">
                        <div>Ahmedabad</div>
                        <div>(3.2 kms)</div>
                    </div>
                    <button className=" mt-3 p-1 w-full text-center text-white rounded-3xl cursor-pointer bg-black">View Details</button>
                </div>

                <div className="rounded-2xl shadow-md px-5 mt-6  p-5 w-full relative max-w-sm overflow-hidden">
                    <div className=" h-50 w-max-w rounded-xl bg-no-repeat bg-cover bg-center" style={{backgroundImage:`url(${Imgh})`}} >
                        <button className="absolute top-6 right-6 w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer z-10">
                            <FaHeart className="text-red-500 w-5 h-5" />  
                        </button>
                    </div>
                    <div className="mt-10 font-bold text-xl">Budget Inn Express</div>
                    <div className="flex gap-3 mt-3">
                        <div className="flex text-yellow-400 mt-1"><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></div>
                        
                        <div>4.5</div>
                    </div>
                    <div className="flex gap-3 mt-3">
                        <div>Ahmedabad</div>
                        <div>(3.2 kms)</div>
                    </div>
                    <button className=" mt-3 p-1 w-full text-center text-white rounded-3xl cursor-pointer bg-black">View Details</button>
                </div>

            </div>



        </div>
        
        </>

    )
}
export default SavedProfile;