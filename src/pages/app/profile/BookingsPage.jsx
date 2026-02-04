import { FaPlus } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { BsClock } from "react-icons/bs";
import { IoCalendarClearOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import Img from '@/assets/Images/hotel_interior.jpg'

const BookingProfile =()=>{
    const navigate = useNavigate()
    const carddetails =[
        {id:1,img:Img,name:"The Grand Palace Restraurant",date:"20-11-2026", time:"11:00 AM",amount:"$$", navi:"/grandpalace",status:"Completed"},
        {id:2,img:Img,name:"Serenity Spa",date:"20-11-2026", time:"1:00 AM",amount:"$$", navi:"/grandpalace",status:"Completed"},
        {id:3,img:Img,name:"PowerFit Gym",date:"20-11-2026", time:"2:00 PM",amount:"$$", navi:"/grandpalace",status:"Completed"},
        {id:4,img:Img,name:"Sushi Master",date:"20-11-2026", time:"8:00 PM",amount:"$$", navi:"/grandpalace",status:"Pending"},
        {id:5,img:Img,name:"Seaside Resort &Spa",date:"20-11-2026", time:"4:00 PM",amount:"$$", navi:"/grandpalace",status:"Completed"},

    ]
    return(
        <>
        <div className="pl-4 pb-8">

        <div className="flex relative">

        <div className="text-3xl font-bold px-2">My Bookings</div>
        <div className="w-fit p-1 flex gap-1 absolute right-2 rounded-xl  bg-linear-to-r from-red-400 to-orange-400 text-white">
           <FaPlus  className="mt-1.5 text-sm font-extralight"/> Now Booking
        </div>
        </div>
        <div className="text-gray-500 px-2">Manage all your reservations</div>

                {carddetails.map((items)=>(
                    <div  key={items.id}>
                        <div className="w-full rounded-2xl p-2 shadow-md relative mt-4">
                         <div className="flex p-2 gap-4">

                    <img src={items.img} className="w-30 h-30 rounded-xl" alt="" />
                <div className="flex flex-col gap-1">

                    <div className="font-bold text-xl">{items.name}</div>
                    <div className="flex gap-4 font-semibold text-gray-500">

                    <div className="flex gap-2"><IoCalendarClearOutline className="mt-1"/>{items.date}</div>
                    <div className="flex gap-2"><BsClock className="mt-1"/>{items.time}</div>
                    <div>{items.amount} </div>

                    </div>

                    <div className="p-1 border border-gray-400 w-fit rounded-2xl mt-2 flex gap-2 font-semibold"><IoEyeOutline className="font-semibold mt-1.5"
                     onClick={()=>navigate(items.navi)} />View Details</div>
                </div>

                <div className="w-fit h-8 absolute right-4 p-1 text-sm bg-red-400 text-white rounded font-semibold">{items.status}</div>
                    </div>
            </div>
        </div>
                ))}

        </div>
        </>

    )
}
export default BookingProfile;