import React from "react";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { FaCheck } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa6";

const BookingSummary = ({booking,step}) => {
     
  // console.log(props.age);
  // console.log(value.name);

    return(
    <div>
        <div className="mx-1 mb-8 rounded-xl shadow-xl bg-white">
                    <div className="flex justify-start">
                      <LuTicket className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
                      <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
                        Booking Summary
                      </h2>
                    </div>
                  <div className="flex flex-row gap-5"> 
                
            {  
            
            step === 1 && 

            <div>

                <div>    <div> <img src={booking.movie?.image} alt="" className='rounded-2xl ml-4 w-32 h-36' /></div>
                     <div className="flex flex-col mb-10 ">
                      <h2 className="font-bold text-lg"> {booking.movie?.name}</h2>
                      <h3 className="font-medium text-sm text-gray-600">
                        {booking.movie?.genre}
                      </h3>
                      <div className="bg-orange-200 flex justify-start gap-1 text-orange-800 px-1 w-max mt-1 rounded-sm">
                        <FaRegStar className="my-auto" />
                        <h2 className="text-sm font-medium">4.5</h2>
                      </div>
                    </div> </div>

                 
                    <hr className="text-gray-400 mx-4 my-4" />
                    <div className="felx flex-col">
                      <div className="flex justify-start gap-2">
                        <CiLocationOn className="ml-4 my-auto" />
                       <h2 className="font-semibold text-sm">{booking.theater}</h2>
                        
                      </div>
                      <div className="flex justify-start gap-2">
                        <SlCalender className="ml-4 my-auto text-sm" />
                        <h2 className="font-semibold text-sm">{booking.date}</h2>
                      </div>
                      <div className="flex justify-start gap-2">
                        <LuClock4 className="ml-4 my-auto text-sm" />
                        <h2 className="font-semibold text-sm">{booking.time}</h2>
                      </div>
                    </div>

                    </div> }

{ step >=2 &&
                    <div>
      <hr className="text-gray-400 mx-4 my-4" />
      <div className="font-bold text-2xl">
        Selected Seats ({selectedseats.length})
      </div>
      <div className="text-gray-600">
        Selected Seats: {selectedseats.join(", ")}
      </div>
      <div className="flex gap-2">
        Tickets :<div> {selectedseats.length}</div>
      </div>
      <hr className=" text-gray-400" />

    </div> }


                    </div>

                    </div>

                    </div>
              
        
      

    )
}

export default BookingSummary;