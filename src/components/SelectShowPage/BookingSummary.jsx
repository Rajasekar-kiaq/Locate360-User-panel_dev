import React from "react";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { FaCheck } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa6";

const BookingSummary = ({ booking, step }) => {
    console.log(step);


    return (
        <div>
            <div className="mx-1 mb-8 mt-4 ml-21 pr-41 mt-4 w-full px-5 rounded-xl bg-white">
                <div className="flex justify-start">
                    <LuTicket className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
                    <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
                        Booking Summary
                    </h2>
                </div>
                <div className="flex flex-col gap-5">

                    {

                        step >= 1 &&

                        <div>

                            <div className="flex flex-row gap-5 ">    <div> <img src={booking.movie?.image} alt="" className='rounded-2xl ml-4 w-32 h-36' /></div>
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
                            </div>

                        </div>}

                    {step >= 2 && (
                        <div>
                            <hr className="text-gray-400 mx-4 my-4" />

                            <div className="ml-4">
                                <h2 className="font-bold text-lg">
                                    Selected Seats ({booking.selectedSeats?.length || 0})
                                </h2>

                                <p className="text-gray-600 text-sm mt-1">
                                    {booking.selectedSeats?.length > 0
                                        ? booking.selectedSeats.join(", ")
                                        : "No seats selected"}
                                </p>

                                <div className="flex gap-2 mt-2 text-sm font-semibold">
                                    Tickets:
                                    <span>{booking.selectedSeats?.length || 0}</span>
                                </div>
                            </div>

                            
                        </div>
                    )}
                </div>
                <hr className="text-gray-400 mx-4 my-4" />
                <div className=" flex flex-row justify-between px-4">
                    <div> Convinience Fee</div>
                    <div>{booking.ConvinenceFees}</div>
                </div>
                <hr className="text-gray-400 mx-4 my-4" />

                <div className=" flex flex-row justify-between font-bold text-xl m-4 " >
                    <div>Total Amount</div>
                    <div>{booking.totalSeatPrice}</div>
                </div>

            </div>

        </div>
    )
}

export default BookingSummary;