import react, { useEffect, useState } from "react";
import Data from "./TheaterData";
import Time from "./Time";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineDateRange } from "react-icons/md";
import DateData from "./DateData";

const SelectTheater = ({ updateBooking }) => {
  const [theater, settheater] = useState();
  const [timeseting] = useState(DateData);
  const [time, settime] = useState();
  const [amount, setamount] = useState();
  const [date, setdate] = useState();

  const HandleTheater = (theatername, prices) => {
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

    
<>
      <div className=" text-center ml-10 mr-10 ">
        <div className='border-gray-100 border rounded-xl px-4'>
          <p className='font-bold text-xl text-start px-2 py-4 '> <MdOutlineDateRange className=' display : inline-block ' /><span className="pt-1 ml-2">Select Date</span></p>
          <div className='grid grid-cols-7 gap-2 pb-4 '>
            {timeseting.map((items) => (
              <button key={items.day} onClick={() => setdate(items.day)}
                className='m-3 text-md font-bold px-10 py-1 border cursor-pointer hover:bg-black hover:text-white border-gray-300 rounded-xl  lg:w-44 text-md'>
                <p>{items.day}</p>
                <p> {items.month}</p>
                <p> {items.date} </p>
              </button>))}
          </div>
        </div>

      </div>


      <div className=" flex flex-col gap-2 m-3 shadow-md rounded-xl p-6  ml-10 mr-10">
        <p className=" text-gray-800 font-bold text-xl mb-2 "> <IoLocationOutline className=" display : inline-block" />  Select Theater</p>
        {data.map((items) => (
          <>
            <div key={items.id} onClick={() => HandleTheater(items.name, items.prices)}
              className="mt-4 border-2 rounded-md border-gray-200 p-3 hover:bg-gray-200 text-left ">
              <p className=" font-bold text-xl"> {items.name} </p>
              <p> <IoLocationOutline className=" display : inline-block font-semibold " /> {items.address} </p>
              {
                theater === `${items.name}` && <Time settime={settime} />
              }
            </div>
          </>

        ))}
      </div>
    
                <div  className=" flex flex-col gap-2 m-3 shadow-md rounded-xl p-6  ml-10 mr-10">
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

                <div className="m-4 shadow-xl  rounded-xl p-8 ml-10 mr-10 ">
                <p className=" font-bold text-xl"> <HiOutlineTicket className=" display : inline-block"/> Booking Summary </p>
                <div className=" flex flex-col gap-4 mt-3 ">
                    <div className=" ml-12 mb-2 ">  
                         <div className=" font-bold text-xl" > The Quantum Paradox </div>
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
                     <div className=" flex flex-row rounded-xl relative font-bold text-xl m-4 shadow-xl p-8  ml-10 mr-10" > 
                        <div>Total Amount</div>
                        <div className="absolute right-4"> {amount} </div>
                      <div className="flex flex-col">

                        </div>
                        </div>
                        <div className="mr-17 pb-6">
              <button
                onClick={HandleContinue}
                className="flex justify-center ml-10 font-medium cursor-pointer w-full gap-3 bg-gray-800 hover:bg-black rounded-xl text-white text-sm p-2 "
                >
                <div>Continue</div>
                <IoIosArrowForward className="my-auto" />
              </button>

                  </div>
             
             
             
             
             </>
            )

}

export default SelectTheater;