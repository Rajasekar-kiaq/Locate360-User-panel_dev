import React from 'react'
import { PiTelevisionSimpleBold } from "react-icons/pi";
import { FaArrowRight } from "react-icons/fa6";

const DthBillDetails = () => {
  return (
    <>
     <div className="flex justify-center items-center">
        <div className=" w-full max-w-6xl mx-auto my-8 rounded-xl shadow-xl ">
            <div className="flex justify-start gap-2 m-4">
                          <div className="bg-purple-300 rounded-3xl my-auto p-3">
                            <PiTelevisionSimpleBold className="my-auto text-white" />
                          </div>
                            <h2 className="font-bold text-lg my-auto">Bill Details</h2>
                        </div>
                        <div className="mx-6 my-6 bg-gray-100 rounded-xl">
                            <div className='flex flex-col gap-3 py-4'>
                                <div className='flex justify-between px-4'>
                                    <h3 className='font-medium text-xs md:text-smtext-gray-700'>Account Number</h3>
                                    <h3 className='font-semibold text-xs md:text-sm '>234546783221980766</h3>
                                </div>
                                <div className='flex justify-between px-4'>
                                    <h3 className='font-medium text-xs md:text-sm text-gray-700'>Consumer Name</h3>
                                    <h3 className='font-semibold text-xs md:text-sm'>John Doe</h3>
                                </div>
                                <div className='flex justify-between px-4'>
                                    <h3 className='font-medium text-xs md:text-sm text-gray-700'>Service Provider</h3>
                                    <h3 className='font-semibold text-xs md:text-sm'>Tata Power</h3>
                                </div>
                                <div className='flex justify-between px-4'>
                                    <h3 className='font-medium text-xs md:text-sm text-gray-700'>Billing period</h3>
                                    <h3 className='font-semibold text-xs md:text-sm'>Nov 2025</h3>
                                </div>
                                <hr className='mx-4 text-gray-300'/>
                                <div className='flex justify-between px-4'>
                                    <h3 className='font-semibold text-sm md:text-lg'>Amount Payable</h3>
                                    <h3 className='font-semibold text-sm md:text-lg'>$91</h3>
                                </div>
                            </div>
                        </div>
                        <div className='mx-6'>
                            <button className="my-4 bg-gray-800 rounded-xl w-full flex justify-center gap-3 p-1">
                                          <h2 className="font-semibold text-white text-xs md:text-sm">Pay Now</h2>
                                          <FaArrowRight className="my-auto text-white" />
                                        </button>
                        </div>
        </div>
     </div>
    </>
  )
}

export default DthBillDetails