import React from "react";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { FaCheck } from "react-icons/fa6";
import { IoIosArrowBack } from "react-icons/io";

const BookingSummary = () => {

    return(
    <div>
        <div className="mx-1 mb-8 rounded-xl shadow-xl bg-white">
                    <div className="flex justify-start">
                      <LuTicket className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
                      <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
                        Booking Summary
                      </h2>
                    </div>
                    <div className="flex flex-col mb-10 pl-20">
                      <h2 className="font-bold text-lg">The Quantum Paradox</h2>
                      <h3 className="font-medium text-sm text-gray-600">
                        Sci-Fi, Thriller
                      </h3>
                      <div className="bg-orange-200 flex justify-start gap-1 text-orange-800 px-1 w-max mt-1 rounded-sm">
                        <FaRegStar className="my-auto" />
                        <h2 className="text-sm font-medium">4.5</h2>
                      </div>
                    </div>
                    <hr className="text-gray-400 mx-4 my-4" />
                    <div className="felx flex-col">
                      <div className="flex justify-start gap-2">
                        <CiLocationOn className="ml-4 my-auto" />
                        <h2 className="font-semibold text-sm">PVR Cinemas Downown</h2>
                      </div>
                      <div className="flex justify-start gap-2">
                        <SlCalender className="ml-4 my-auto text-sm" />
                        <h2 className="font-semibold text-sm">Tomorrow, Nov</h2>
                      </div>
                      <div className="flex justify-start gap-2">
                        <LuClock4 className="ml-4 my-auto text-sm" />
                        <h2 className="font-semibold text-sm">10:00 AM</h2>
                      </div>
                    </div>
        
                    <hr className="text-gray-400 mx-4 my-4" />
                    <div className="felx flex-col ml-4">
                      <h2 className="font-semibold text-sm">Selected Seats</h2>
                      <h2 className="font-semibold text-sm">(5)</h2>
                      <h2 className="text-gray-600 text-sm font-normal">
                        A10,A11,B11,A12,B12
                      </h2>
                      <h2 className="font-semibold text-sm">Tickets:</h2>
                      <h2 className="font-semibold text-sm">$1000</h2>
                    </div>
        
                    <hr className="text-gray-400 mx-4 my-4" />
        
                    <div className="felx flex-col ml-4">
                      <h2 className="font-semibold text-lg">Food & Beverages</h2>
                      <div className="my-2 mr-4">
                        <div className="flex justify-between">
                          <h2 className="font-semibold text-sm">Popcorn (Large) x</h2>
                          <h2 className="font-semibold text-sm">$25</h2>
                        </div>
                        <div className="flex justify-between">
                          <h2 className="font-semibold text-sm">Popcorn (Medium) x</h2>
                          <h2 className="font-semibold text-sm">$15</h2>
                        </div>
                        <div className="flex justify-between">
                          <h2 className="font-semibold text-sm">Coke (Large) x</h2>
                          <h2 className="font-semibold text-sm">$12</h2>
                        </div>
                      </div>
                      <h2 className="font-semibold text-sm">Food Total:</h2>
                      <h2 className="font-semibold text-sm">$520</h2>
                    </div>
        
                    <hr className="text-gray-400 mx-4 my-4" />
                    <div className="flex flex-col ml-4 mr-4">
                      <div className="flex justify-between">
                        <h3 className="text-sm font-semibold">Subtotal</h3>
                        <h3 className="font-semibold text-sm">$152</h3>
                      </div>
                      <div className="flex justify-between">
                        <h3 className="text-sm font-semibold">Convenience Fee</h3>
                        <h3 className="text-sm font-semibold">$76</h3>
                      </div>
                    </div>
                    <hr className="text-gray-400 mx-4 my-4" />
                    <div className="flex justify-between mx-4">
                      <h3 className="text-lg font-semibold">Total Amount</h3>
                      <h3 className="text-lg font-semibold">$1596</h3>
                    </div>
                    <div className="mx-4 pb-4">
                      <button
                        onClick={handlePayment}
                        className="flex justify-center font-medium cursor-pointer w-full gap-3 bg-green-600 hover:bg-black rounded-xl text-white text-sm p-2 my-4"
                      >
                        <FaCheck className="my-auto" />
                        <div>Continue Booking</div>
                      </button>
                      <button
                        onClick={() => }
                        className="flex justify-center hover:bg-gray-100 cursor-pointer w-full gap-3 border border-gray-300 rounded-xl text-sm p-2 my-4 font-medium"
                      >
                        <div>Back</div>
                        <IoIosArrowBack className="my-auto" />
                      </button>
                    </div>
                  </div>

    </div>

    )
}