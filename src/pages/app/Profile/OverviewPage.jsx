import { FaRegStar } from "react-icons/fa";
import { MdOutlineCalendarToday, MdOutlineLoyalty } from "react-icons/md";
import { IoGiftOutline } from "react-icons/io5";
import { PiClock } from "react-icons/pi";
import { PiClockCounterClockwise } from "react-icons/pi";
import { IoHeartOutline } from "react-icons/io5";
import { IoArrowForwardOutline } from "react-icons/io5";
import Img from "@/assets/Images/hotel_interior.jpg"

const OverviewProfile=()=>{

  const activitydetails =[
    {id:1, bgcolor:"bg-blue-200", msg:"You reviewed The Grand Palace Restraurant",icon:<FaRegStar className="text-blue-700"/>,days:"2 days ago"},
    {id:2, bgcolor:"bg-green-200", msg:"Booking confirmed at Serenity Spa",icon:<PiClock className="text-green-700"/>,days:"3 days ago"},
    {id:3, bgcolor:"bg-red-200", msg:"Saved 3 new places",icon:<IoHeartOutline className="text-red-700"/>,days:"5 days ago"},

  ]

  const bookingsdetails=[
    {id:1, name:"The Grand Palace Restraurant", img:Img},
    {id:2, name:"Sushi Master", img:Img},
    {id:3, name:"Holiday INN", img:Img},

  ]

    return(
        <>


      <div className="flex pl-4 gap-6">
        <div className="p-3  mt-5 w-full rounded-2xl shadow-md bg-white pb-4 ">
            <div className="flex gap-3 relative">
                <MdOutlineCalendarToday className="mt-1.5 font-bold "/><div className="font-bold text-xl">Upcoming Bookings</div>
                <div className="absolute right-2  mt-1 flex gap-1"> View All <IoArrowForwardOutline className="mt-1.5" /></div>
            </div>
        </div>
        <div className="p-3  mt-5 w-full rounded-2xl shadow-md bg-white pb-4 ">
            <div className="flex gap-3">
                <PiClockCounterClockwise  className="mt-1.5 font-bold w-5 h-5"/><div className="font-bold text-xl">Recent Activity</div>
            </div>
            {activitydetails.map((items)=>(
                <div key={items.id}>

                <div className="flex gap-3 mt-4 px-7">

                    <div className={`w-8 h-8 p-2 rounded-full flex justify-center items-center ${items.bgcolor}`}>{items.icon}</div>
                    <div className="font-bold">{items.msg}</div>
                </div>
                    <div className="px-18 text-gray-500 text-sm">{items.days}</div>
                </div>
            ))}

                
        </div>
      </div>


        <div className="pl-4 pb-8 ">

        <div className="px-4 p-3  mt-10 w-full rounded-2xl shadow-md bg-white pb-4 ">
            <div className="flex gap-3 mt-4">

                <IoGiftOutline  className="mt-1.5 font-bold "/><div className="font-bold text-xl">Recommended for you</div>
            </div>

            <div className="grid grid-cols-3 gap-10 mt-4">
            {bookingsdetails.map((items)=>(
                <div key={items.id}>

            <div className="flex flex-col">

                <img className="w-140 h-40 rounded-xl" src={items.img} alt="" />
                <h1 className="mt-1  text-xl font-bold">{items.name}</h1>
                <div>Restraurants</div>
            </div>
            </div>
            ))}
            </div>
        </div>

        </div>





        </>
    )
}
export default OverviewProfile;