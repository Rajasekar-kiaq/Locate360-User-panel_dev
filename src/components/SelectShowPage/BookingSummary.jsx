import React from "react";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { FaCheck } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa6";
import ScrollTop from '@/components/scrolltop/ScrollTop.jsx';

const BookingSummary = ({ booking, step }) => {
    console.log(booking.total);


    return (
        <div>
            {/* <ScrollTop /> */}
            {/* {(step <= 3 && step >= 1) && ( */}
                <div className="flex justify-center items-center mt-4 px-3">
                    <div className="w-full md:mx-18 mx-2 mb-8 rounded-xl shadow-xl bg-white">
                        <div className="flex justify-start">
                            <LuTicket className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
                            <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
                                Booking Summary
                            </h2>
                        </div>
                        <div className="flex flex-row gap-4">

                            <div> <img src={booking.movie?.image} alt="" className='rounded-2xl ml-4 w-32 h-36' /></div>
                            <div className="flex flex-col mb-10 ">
                                <h2 className="font-bold text-lg"> {booking.movie?.name}</h2>
                                <h3 className="font-medium text-sm text-gray-600">
                                    {booking.movie?.genre}
                                </h3>

                                <div className="bg-orange-200 flex justify-start gap-1 text-orange-800 px-1 w-max mt-1 rounded-sm">
                                    <FaRegStar className="my-auto" />
                                    <h2 className="text-sm font-medium">4.5</h2>
                                </div>
                            </div>  </div>
                        <hr className="text-gray-400 mx-4 my-4" />
                        {step >= 1 && (<div className="felx flex-col">
                            <div className="flex justify-start gap-2 mt-1">
                                <CiLocationOn className="ml-4 my-auto" />
                                <h2 className="font-semibold text-sm">{booking.theater}</h2>
                            </div>
                            <div className="flex justify-start gap-2 mt-1">
                                <SlCalender className="ml-4 my-auto text-sm" />
                                <h2 className="font-semibold text-sm">{booking.date}</h2>
                            </div>
                            <div className="flex justify-start gap-2 mt-1">
                                <LuClock4 className="ml-4 my-auto text-sm" />
                                <h2 className="font-semibold text-sm">{booking.time}</h2>
                            </div>
                        </div>)}

                        {step >= 2 && (<div> <hr className="text-gray-400 mx-4 my-4" />
                            <div className="felx flex-col ml-4">
                                <h2 className="font-semibold text-sm">Selected Seats ({booking.selectedSeats?.length || 0})</h2>
                                {/* <h2 className="font-semibold text-sm"> </h2> */}
                                <h2 className="text-gray-600 text-sm font-normal">
                                    {booking.selectedSeats?.length > 0
                                        ? booking.selectedSeats.join(", ")
                                        : "No seats selected"}
                                </h2>
                                <h2 className="font-semibold text-sm">Tickets: {booking.selectedSeats?.length || 0} </h2>
                                <h2 className="font-semibold text-sm">{booking.totalSeatPrice}</h2>
                            </div>  </div>)}

                            {step >= 3 && (<div> <hr className="text-gray-400 mx-4 my-4" />

                            <div className="felx flex-col ml-4">
              <h2 className="font-semibold text-lg">Food & Beverages</h2>
              {/* {Object.keys(add).length === 0 ? (
                  <p>No food items added</p>
              ) : (
                   <div className="my-2 mr-4">
                    {Object.values(add).map((item) => (
                      <div
                      key={item.id}
                      className="flex justify-between">
                  <h2 className="font-semibold text-sm">{item.name} ({item.qty})</h2>
                  <h2 className="font-semibold text-sm">$ {item.price * item.qty}</h2>
                </div>
                    ))}
                 <h2 className="font-semibold text-sm">Food Total:</h2>
              <h2 className="font-semibold text-sm">$ {total.toFixed(2)}</h2>
              </div>
              )} */}

              <h2 className="font-semibold text-sm">Food Total: $ {booking.total}</h2>
              {/* <h2 className="font-semibold text-sm"></h2> */}
             
             
            </div>
                             </div>)}

                        <hr className="text-gray-400 mx-4 my-4" />
                        <div className="flex flex-col ml-4 mr-4">
                            <div className="flex justify-between">
                                <h3 className="text-sm font-semibold">Convenience Fee</h3>
                                <h3 className="text-sm font-semibold">{booking.ConvinenceFees}</h3>
                            </div>
                        </div>
                        <hr className="text-gray-400 mx-4 my-4" />
                        <div className="flex justify-between mx-4">
                            <h3 className="text-lg font-semibold">Total Amount</h3>
                            <h3 className="text-lg font-semibold">{booking.totalSeatPrice}</h3>
                        </div>
                    </div>
                </div>
            {/* )} */}

        </div>
    )
}

export default BookingSummary;