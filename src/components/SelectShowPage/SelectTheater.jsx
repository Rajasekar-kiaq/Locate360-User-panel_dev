import { useState } from "react";
import Data from "./TheaterData";
import Time from "./Time";
import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineTicket } from "react-icons/hi";
import { FaRegStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { PiGreaterThan } from "react-icons/pi";
import { MdOutlineDateRange } from "react-icons/md";
import DateData from "./DateData";
import React from "react";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

const SelectTheater = ({value}) => {
    const [theater,settheater] = useState();
    const [timeseting] = useState(DateData);
    const [time, settime] = useState();
    const [amount,setamount] = useState();
    const [date,setdate] = useState();
    const HandleTheater = (theatername,prices) =>{
         settheater(theatername);
         setamount(prices);
    }
    const navigate = useNavigate();
      const HandleContinue = () =>{

    if(date && time && theater ){
        navigate(`/selectseats`);
    }

    else{
      alert( " click all the three date time and theater ");
    }
     
  }
     const [data] = useState(Data);
          return (

            <div>
                 
                 <div className=" text-center ml-10 mr-10 "> 
                   <div className='border-gray-100 border rounded-xl px-4'>
                           <p className='font-bold text-xl text-start px-2 py-4 '> <MdOutlineDateRange  className=' display : inline-block '/><span className="pt-1 ml-2">Select Date</span></p>
                       <div className='grid grid-cols-7 gap-2 pb-4 '>
                           {  timeseting.map((items) => (
                           <button  onClick = { ()=> setdate(items.day) }
                               className={`text-md font-bold ${date === items.day? "bg-gray-300 text-black":"bg-white hover:bg-gray-500 hover:text-white"} p-2 border cursor-pointer  border-gray-300 rounded-xl text-md`}>
                               <p>{items.day}</p>
                               <p> {items.month}</p>
                               <p> {items.date} </p>
                           </button>)) }
                       </div>
                       </div>

                   </div>


                <div  className=" flex flex-col gap-2 m-3 shadow-md rounded-xl p-6  ml-10 mr-10">
                                <p className=" text-gray-800 font-bold text-xl mb-2 "> <IoLocationOutline className=" display : inline-block"/>  Select Theater</p>
                                {  data.map((items) => (
                                  <>
                                <div key={items.id} onClick = { () => HandleTheater(items.name,items.prices)}
                                className={`mt-4 border-2 rounded-md border-gray-200 p-3  text-left ${theater===items.name?"bg-gray-300 text-black":"bg-white hover:bg-gray-500 hover:text-white "}`}> 
                                    <p className=" font-bold text-xl"> {items.name} </p>
                                    <p> <IoLocationOutline className=" display : inline-block font-semibold "/> {items.address} </p>
                                      {
                                        theater === `${items.name}` && <Time  settime = {settime } />
                                      }
                                </div>
                                      </>
                             
                            ))}
                            </div> 

                <div className="m-4  rounded-xl p-5 ml-10 mr-10 ">
                <p className=" font-bold text-xl"> <HiOutlineTicket className=" display : inline-block"/> Booking Summary </p>
                <div className=" flex flex-col gap-4 mt-3 ">
                    <div className=" ml-12 mb-2 ">  
                         <div className=" font-bold text-xl" > {value.name}</div>
                         <div> {theater} </div>
                         <div className=" text-sm font-bold pt-3 pb-3"> {time}  {date}  </div> 
                        
                         <div className=" text-orange-900 bg-yellow-300 px-1 mt-1 display : inline-block  "> <FaRegStar className=" display : inline-block " /> <p className=" display : inline-block"> 4.5  </p></div>
                    </div>
                        </div>
                        <div className=" mt-1 flex flex-row justify-between"> 
                            <div> Convinience Fee</div>
                            <div> {amount} </div>
                        </div>
                     <hr className=" text-gray-400" />
                     </div>
                     <div className=" flex flex-row rounded-xl relative font-bold text-xl m-4 shadow p-5  ml-10 mr-10" > 
                        <div>Total Amount</div>
                        <div className="absolute right-4"> {amount} </div>
                      <div className="flex flex-col">

                        </div>
                        </div>
                        <div className="mr-17 pb-8">
              {/* <button
                onClick={HandleContinue}
                className="flex justify-center ml-10 font-medium cursor-pointer w-full gap-3 bg-gray-800 hover:bg-black rounded-xl text-white text-sm p-2 "
                >
                <div>Continue</div>
                <IoIosArrowForward className="my-auto" />
              </button> */}

                  </div>
             
                </div>


          )

}

export default SelectTheater;