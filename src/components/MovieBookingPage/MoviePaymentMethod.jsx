import React from 'react'
import { MdOutlinePayment } from "react-icons/md";

const MoviePaymentMethod = () => {
  return (
    <>
    <div className="flex justify-center items-center">
        <div className="w-full max-w-6xl mx-auto my-6 rounded-xl shadow-xl">
            <div className='flex justify-start gap-1 mx-5 my-4'>
                <MdOutlinePayment className='my-auto h-5 w-5'/>
             <h2 className="font-bold text-lg md:text-xl py-auto">
            Payment Method
          </h2>
            </div>  
             <div className="flex flex-col mx-6 gap-3 mb-4">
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
    </div>
    </>
  )
}

export default MoviePaymentMethod