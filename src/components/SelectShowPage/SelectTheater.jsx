import react, { useEffect, useState } from "react";
import Data from "./TheaterData";
import Time from "./Time";
import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineTicket } from "react-icons/hi";
import { FaRegStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { PiGreaterThan } from "react-icons/pi";
import { MdOutlineDateRange } from "react-icons/md";
import DateData from "./DateData";
import BookingSummary from "./BookingSummary1";
import SelectedSeatsComp from "@/pages/app/Bookings/Movie/SelectSeatPage";

const SelectTheater = ({updateBooking }) => {
    const [theater,settheater] = useState();
    const [timeseting] = useState(DateData);
    const [time, settime] = useState();
    const [amount,setamount] = useState();
    const [date,setdate] = useState();

    const HandleTheater = (theatername,prices) =>{
         settheater(theatername);
         setamount(prices);
    }
  
     useEffect(() => {
  updateBooking(prev => ({
    ...prev,
    theater,
    date,
    time,
    amount
  }));
}, [theater, date, time, amount]);

     const [data] = useState(Data);
          return (

            <div>
                 
                 <div className=" text-center ml-15 mr-15 "> 
                   <div className='border-gray-100 border rounded-xl px-4'>
                           <p className='font-bold text-xl text-start px-2 py-4 '> <MdOutlineDateRange  className=' display : inline-block '/>Select Date</p>
                       <div className='flex flex-col lg:flex-row  '>
                           {  timeseting.map((items) => (
                           <button key = {items.day}  onClick = { ()=> setdate(items.day) }
                               className='m-3 text-md font-bold px-10 py-1 border cursor-pointer hover:bg-black hover:text-white border-gray-300 rounded-xl  lg:w-44 text-md'>
                               <p>{items.day}</p>
                               <p> {items.month}</p>
                               <p> {items.date} </p>
                           </button>)) }
                       </div>
                       </div>

                   </div>


                <div  className=" flex flex-col gap-2 m-3 shadow-md rounded-xl p-6  ml-14 mr-14">
                                <p className=" text-gray-800 font-bold text-xl mb-2 "> <IoLocationOutline className=" display : inline-block"/>  Select Theater</p>
                                {  data.map((items) => (
                                  <>
                                <div key={items.id} onClick = { () => HandleTheater(items.name,items.prices)}
                                className="mt-4 border-2 rounded-md border-gray-200 p-3 hover:bg-gray-200 text-left "> 
                                    <p className=" font-bold text-xl"> {items.name} </p>
                                    <p> <IoLocationOutline className=" display : inline-block font-semibold "/> {items.address} </p>
                                      {
                                        theater === `${items.name}` && <Time  settime = {settime } />
                                      }
                                </div>
                                      </>
                             
                            ))}
                            </div>  

            </div>
          )

}

export default SelectTheater;