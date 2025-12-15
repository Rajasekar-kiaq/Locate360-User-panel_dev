import { FaRegStar } from "react-icons/fa";
import { PiGreaterThan } from "react-icons/pi";
import { HiOutlineTicket } from "react-icons/hi";
import { PiLessThan } from "react-icons/pi";
import { LuBuilding2 } from "react-icons/lu";
import { useState } from "react";
import { CiLocationOn } from "react-icons/ci";
import { CiCalendar } from "react-icons/ci";
import { GoClock } from "react-icons/go";
import { RiSofaLine } from "react-icons/ri";
import Img from '@assets/Images/Image 2025.jpeg'


function SelectedSeats(){

const rows = ["A","B","C","D","E","F","G","H","I","J"];
  const seatsPerRow = 15;

  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };


    return(
        <>

        <div className="mt-5  px-5">

    <div className='px-5 text-white bg-linear-to-r from-violet-900 to-orange-100 m-2'>
        <img src={Img} alt="" className='rounded-2xl p-2 w-32' />
        <button className='bg-violet-300 rounded-md text-sm flex'>
          Now Booking
          </button>
        <p className='md:text-5xl font-bold text-3xl m-2'>The Quantum paradox</p>
        <div className='flex gap-4 m-2'>
        <div>
            <button className='bg-violet-300 rounded-md px-2 text-sm'>Sci-Fi, Thirller</button>
        </div>
        <div>2h 30min</div>
        <div>UA</div>
        <div>2025</div>
        </div>
        <div className='p-2'>Experience the ultimate cinematic adventure with state-of-the-art sound</div>

    </div>
 

    <div className="shadow-2xl bg-gray-200 p-3">
        <div className="flex gap-4 ">

        <button className="flex gap-2 ml-4 text-sm mt-1"> <PiLessThan  className="w-3 h-3 mt-2"/> 
            <h1 className="mt-0.5">Back</h1>
        </button>
        <div className=" p-3 w-10 rounded-2xl bg-linear-to-r from-gray-900 to-white-800">
            <LuBuilding2 />
        </div>
        <div className="font-bold text-xl mt-0.5">Locate360</div>
        <div className="p-2 w-47 gap-3 rounded bg-orange-400 absolute right-8 flex ">
            <HiOutlineTicket className="mt-1 text-white" /> <div className="text-sm text-white ">The Quantum Paradox</div>
        </div>
        </div>
    </div>


    <div className="flex justify-center shadow-2xl bg-gray-100 p-3 gap-3 ">
        <button className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-white-800 cursor-pointer">
                <div className="text-center text-white">1</div>
        </button>
        <h1 className="mt-2 text-sm">Select Show</h1>
        <PiGreaterThan className=" mt-3 text-sm" />

         <button className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-white-800 cursor-pointer">
                <div className="text-center text-white">2</div>
        </button>
        <h1 className="mt-2 text-sm">Select Seat</h1>

        <PiGreaterThan className=" mt-3 text-sm" />

         <button className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-white-800 cursor-pointer">
                <div className="text-center text-white">3</div>
        </button>
        <h1 className="mt-2 text-sm">Food & Drinks</h1>

        <PiGreaterThan className=" mt-3 text-sm" />

         <button className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-white-800 cursor-pointer">
                <div className="text-center text-white">4</div>
        </button>
        <h1 className="mt-2 text-sm">Payment</h1>

        </div>

      
        <div className=" mt-10 w-full rounded-2xl shadow-2xl">
            <div className="flex mt-3 gap-4">
                <RiSofaLine  className="w-5 h-5 mt-1 ml-3"/>
                <h1 className=" font-bold mb-1">Select Seats</h1>
                <h1 className="text-sm absolute right-6">5 selected</h1>
            </div>

        </div>

        <div className="flex mt-5 gap-3 text-center">

        <div className="rounded-2xl shadow-2xl bg-linear-to-r from-gray-900 to-white-800 p-4 w-100 ">

           <div className="text-white">
                <h1>$200 Regular</h1>
                <h1>45 available</h1>
            </div>
        </div>

         <div className="rounded-2xl shadow-2xl  p-4 w-100">

           <div className="">
                <h1>$200 Regular</h1>
                <h1>45 available</h1>
            </div>
        </div>

         <div className="rounded-2xl shadow-2xl p-4 w-100">

           <div className="">
                <h1>$200 Regular</h1>
                <h1>45 available</h1>
            </div>
        </div>


        </div>

        <div className="w-full mt-5 h-1 rounded-3xl bg-gray-600"></div>

        <h1 className="text-sm  text-center mt-2 text-gray-700">Screen this way</h1>


        
    <div className=" p-5 ml-2  mt-5 mr-5 bg-gray-100 shadow-xl rounded-2xl  ">
        <div className="bg-white  h-100 w-150 ml-6 rounded-md  ">
            <h1 className="font-bold text-md mt-8 ml-5"> Select Seats</h1> 
             
    <div className = " flex flex-col ml-5 h-80 mt-5">
      {rows.map((row) => (
        <div key={row} className="flex mb-2 items-center">
          <span className="w-6 mr-6 font-bold">{row}</span>
          {Array.from({ length: seatsPerRow }, (_, i) => {
            const seatId = `${row}${i + 1}`;
            const isSelected = selectedSeats.includes(seatId);
            return (
              <div
                key={seatId}
                className={`w-6 h-4 m-1  flex items-center justify-center rounded cursor-pointer
                  ${isSelected ? "bg-linear-to-r from-gray-900 to-white-200 text-white" : "bg-gray-100 hover:bg-gray-700"}
                `}
                onClick={() => toggleSeat(seatId)}>{i + 1}
              </div>
            );
          })}

          
        </div>
       
      ))}

            

            </div>
        </div>
            <div className="flex gap-2 justify-center">
                <div className="  border rounded-xl p-3 mt-4 bg-white"></div>
                    <h1 className="mt-4.5 text-sm">Available</h1>
                    <div className=" ml-3 rounded-xl p-3 w-4  mt-4 bg-linear-to-r from-gray-900 to-white-800"></div>
                    <h1 className="mt-4.5 text-sm">Selected</h1>
                    <div className=" bg-gray-500 ml-3 rounded-xl p-3 w-4  mt-4"></div>
                    <h1 className="mt-4.5 text-sm">Booked</h1>

            </div>
        </div>
     
        <div className=" m-4 shadow-2xl rounded-2xl p-8 ">            
                <div className=" flex flex-col gap-4 ">
                        <p className=" font-bold text-xl"> <HiOutlineTicket className=" display : inline-block"/> Booking Summary </p>
                    <div className=" ml-12 mb-2 ">
                         <div className=" font-bold text-xl" > The Quantum Paradox </div>
                         <div> Sci-Fi, Thriller </div>
                         <div className=" text-orange-900 bg-yellow-300 px-1 mt-1 display : inline-block "> <FaRegStar className=" display : inline-block " />
                              <p className=" display : inline-block ml-1 "> 4.5 </p>
                          </div>
                    </div>
                    <hr className=" text-gray-400" />
                    
                    <div className="mt-2 flex gap-2">
                        <CiLocationOn  className="w-5 h-5 mt-1"  /> 
                        <div>PVR Cinemas Downtown</div>
                    </div>
                    <div className="flex gap-2">
                        <CiCalendar className="w-5 h-5 mt-1"  /> 
                        <div>Tomorrow Nov 20</div>

                    </div>
                    <div className="flex gap-2">
                        <GoClock className="w-5 h-5 mt-1 " /> 
                        <div>10:00 AM</div>
                    </div>

                     <hr className=" text-gray-400" />

                     <div className="font-bold">Selected Seats (5)</div>
                     <div className="text-gray-500"> A10,A11,A12,B11,B12</div>
                     <div className="flex gap-2">Tickets :<div> ₹1000</div></div>

                    <hr className=" text-gray-400" />



                    <div className=" flex flex-col gap-2 mt-2">
                        <div className=" flex flex-row justify-between">
                            <div> Subtotal</div>
                            <div> ₹ 0</div>
                        </div>
                        <div className=" flex flex-row justify-between">
                            <div> Convinience Fee</div>
                            <div> ₹ 0.0</div>
                        </div>
                     <hr className=" text-gray-400" />
                     </div>
                     <div className=" flex flex-row justify-between font-bold text-xl" >
                        <div>Total Ammount</div>
                        <div> ₹ 0.0</div>
                     </div>

                    <button className="flex flex-row justify-center cursor-pointer hover:shadow-2xl bg-linear-to-r from-gray-600 to-white p-2  text-white rounded-xl hover:  ">
                        <div className="text-center">Continue <PiGreaterThan className=" display : inline-block text-white ml-2 " /> 
                         </div>
                      </button>

                        <button className="flex flex-row justify-center border cursor-pointer hover:shadow-2xl rounded-3xl p-4 py-2 ">
                                <div ><PiLessThan className=" display : inline-block mr-3 mb-0.5 " /> Back 
                            </div>
                         </button>
                </div>
            </div>
        </div>

        </>
    )
}

export default SelectedSeats;