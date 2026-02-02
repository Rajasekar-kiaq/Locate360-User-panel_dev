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
            { (step <=2 && step >=1 )  && (
                <div className="flex justify-center items-center ml-21 pr-41  w-full mt-4">
                    <div className="p-5  w-full mb-8  rounded-xl shadow-xl bg-white ">
                        <div className="flex justify-start relative  mt-1">
                            <LuTicket className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
                            <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
                                Booking Summary
                            </h2>
                        </div>
                        <div className="flex flex-col md:flex-row gap-5">

                            {

                                (step >= 1) &&

                                <div className="flex flex-col items-center ">

                                    <div className="">
                                        <div> <img src={booking.movie?.image} alt="" className='rounded-2xl ml-4 w-32 h-36' /></div>
                                        <div className="flex flex-col mb-10 ">
                                            <h2 className="font-bold text-lg"> {booking.movie?.name}</h2>
                                            <h3 className="font-medium text-sm text-gray-600">
                                                {booking.movie?.genre}
                                            </h3>
                                            <div className="bg-orange-200 flex justify-start gap-1 ml-14  text-orange-800 px-1 w-max mt-3 rounded-sm">
                                                <FaRegStar className="my-auto" />
                                                <h2 className="text-sm font-medium ">4.5</h2>
                                            </div>
                                        </div>
                                    </div>


                                    {/* <hr className="text-gray-400 mx-4 my-4" /> */}
                                    <div className="felx flex-col absolute right-25 mt-4 ">
                                        <div className="flex  gap-3">
                                            <CiLocationOn className="w-6 h-6 mt-1" />
                                            <h2 className="font-semibold ">{booking.theater}</h2>

                                        </div>
                                        <div className="flex  gap-3 mt-4">
                                            <SlCalender className="w-5 h-5 mt-1 " />
                                            <h2 className="font-semibold">{booking.date}</h2>
                                        </div>
                                        <div className="flex gap-3 mt-4">
                                            <LuClock4 className="w-5 h-5 mt-1 " />
                                            <h2 className="font-semibold ">{booking.time}</h2>
                                        </div>
                                    </div>

                                </div>}

                            {(step >= 2) && (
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
            )}

        </div>
    )
}

export default BookingSummary;