import React from 'react'
import { MdOutlinePayment } from "react-icons/md";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { FaCheck } from "react-icons/fa6";
import { IoIosArrowBack } from "react-icons/io";



const MoviePaymentMethod = () => {
  return (
    <>
    <div className="flex justify-center items-center">
      <div className='w-full max-w-6xl'>
<div className=" mx-auto my-6 rounded-xl shadow-xl">
            <div className='flex justify-start gap-1 mx-5 my-4'>
                <MdOutlinePayment className='my-auto h-5 w-5'/>
             <h2 className="font-bold text-lg md:text-xl py-auto">
            Payment Method
          </h2>
            </div>  
             <div className="flex flex-col mx-6 gap-3 mb-4 pb-4">
                 <div className="border border-gray-400 rounded-xl hover:bg-blue-100 hover:outline-2 outline-black">
                     <div className="flex justify-start p-3 gap-3"> 
                            <div className="my-auto bg-blue-200 rounded-xl">
                                          <MdOutlinePayment className="h-5 w-5 m-2 text-blue-800" />
                                        </div>
                                          <h2 className="font-semibold text-sm my-auto">Credit/Debit Card</h2>
                     </div>
                 </div>
                 <div className="border border-gray-400 rounded-xl hover:bg-blue-100 hover:outline-2 outline-black">
                     <div className="flex justify-start p-3 gap-3"> 
                            <div className="my-auto bg-blue-200 rounded-xl">
                                          <MdOutlinePayment className="h-5 w-5 m-2 text-blue-800" />
                                        </div>
                                          <h2 className="font-semibold text-sm my-auto">UPI Payment</h2>
                     </div>
                 </div>
                 <div className="border border-gray-400 rounded-xl hover:bg-blue-100 hover:outline-2 outline-black">
                     <div className="flex justify-start p-3 gap-3"> 
                            <div className="my-auto bg-blue-200 rounded-xl">
                                          <MdOutlinePayment className="h-5 w-5 m-2 text-blue-800" />
                                        </div>
                                          <h2 className="font-semibold text-sm my-auto">Net Banking</h2>
                     </div>
                 </div>
                 <div className="border border-gray-400 rounded-xl hover:bg-blue-100 hover:outline-2 outline-black">
                     <div className="flex justify-start p-3 gap-3"> 
                            <div className="my-auto bg-blue-200 rounded-xl">
                                          <MdOutlinePayment className="h-5 w-5 m-2 text-blue-800" />
                                        </div>
                                          <h2 className="font-semibold text-sm my-auto">Digital Wallets</h2>
                     </div>
                 </div>
             </div>
        </div>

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
                              <h2 className="font-semibold text-sm">
                                Popcorn (Large) x
                              </h2>
                              <h2 className="font-semibold text-sm">$25</h2>
                            </div>
                            <div className="flex justify-between">
                              <h2 className="font-semibold text-sm">
                                Popcorn (Medium) x
                              </h2>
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
                        onClick={() => navigate("/payments")}
                        className="flex justify-center font-medium cursor-pointer w-full gap-3 bg-green-600 hover:bg-black rounded-xl text-white text-sm p-2 my-4"
                      >
                        <FaCheck className="my-auto" />
                        <div>Continue Booking</div>
                      </button>
                      <button
                        onClick={() => navigate("/selectseats")}
                        className="flex justify-center hover:bg-gray-100 cursor-pointer w-full gap-3 border border-gray-300 rounded-xl text-sm p-2 my-4 font-medium"
                      >
                        <div>Back</div>
                        <IoIosArrowBack className="my-auto" />
                      </button>
                    </div>
                  </div>
      </div>
        
                
    </div>
    </>
  )
}

export default MoviePaymentMethod