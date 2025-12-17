import { TiTick } from "react-icons/ti";
import { CiMobile1 } from "react-icons/ci";
import { MdOutlineFileDownload } from "react-icons/md";
import { IoShareSocialOutline } from "react-icons/io5";
import { BsArrowRepeat } from "react-icons/bs";
import { LuBuilding2 } from "react-icons/lu";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function PaymentSuccess(){
    const navigate= useNavigate()
    const [Mobileno,setMobileno] = useState('9876543210')
    const [Amount, setAmount] = useState('199')

    return(
        <> 
        
        <div className="p-2 mt-10 shadow-sm flex gap-4 px-8 ">
            <button className="flex" onClick={()=>navigate('/PreviousPage')}>
                <IoIosArrowBack className="mt-2 w-5 h-5"/>
                <div className="mt-1">Back</div>
            </button>
            <div className="rounded-full w-10 h-10 ml-3 bg-gray-900  flex justify-center ">
                <LuBuilding2 className="mt-2 w-5 h-5 text-white"/>

            </div>
                <div className="font-bold text-2xl mt-1 text-gray-600">Locate360</div>

        </div>      
            <div className="w-full rounded-4xl shadow-2xl p-4 ">
               
                <div className=" w-full h-60 rounded-2xl bg-linear-to-r from-green-400 to-green-600">
                   
                        <div className="flex justify-center items-center">
                            <div className="p-4 rounded-full  bg-white mt-5 flex justify-center ">
                                <TiTick className="w-10 h-10  text-green-500" />
                            </div> 
                        </div>
                            <div className="flex justify-center">
                                <h1 className="text-3xl  mt-5 font-bold text-white">Payment Succesful!</h1>
                            </div>

                            <div className="flex justify-center">
                                <h1 className="text-sm mt-2 text-white">Your Transaction has been Successfully Completed</h1>
                            </div>
                        </div>

            <div className="w-full p-1 rounded-xl bg-gray-100 mt-8  ">
                 <div className="flex">
                    <div className="flex justify-center items-center p-4 w-4 h-4 m-4 rounded-xl bg-green-200">
                        <div className="">
                             <CiMobile1 className="w-5 h-5 text-green-600" />
                           
                        </div>
                    </div>
                    <h1 className="font-bold text-xl mt-4">Transaction Summary</h1>

                 </div>

                 <div className="flex m-5 ">
                    <h1 className="text-sm text-gray-600">Transaction ID</h1>
                    <div className="text-sm absolute right-8 font-bold">TXN175894977593</div>
                 </div>

                 <div className="flex m-5">
                    <h1 className="text-sm text-gray-600">Service</h1>
                    <div className="text-sm absolute right-8 font-bold">Mobile</div>
                 </div>

                 <div className="flex m-5">
                    <h1 className="text-sm text-gray-600">Mobile Number</h1>
                    <div className="text-sm absolute right-8 font-bold">{Mobileno}</div>
                 </div>

                 <div className="flex m-5">
                    <h1 className="text-sm text-gray-600">Amount Paid</h1>
                    <div className=" absolute right-8 text-green-600 font-bold">₹ {Amount}</div>
                 </div>

                 <div className="flex m-5">
                    <h1 className="text-sm text-gray-600">Payment Method</h1>
                    <div className="text-sm absolute right-8 font-bold">Upi</div>
                 </div>

                 <div className="flex m-5 ">
                    <h1 className="text-sm text-gray-600">Date & Time</h1>
                    <div className="text-sm  absolute right-8 font-bold">25/11/2025, 18:31:05</div>
                 </div>

             </div>
                

                <div className="flex gap-2 mt-8">

                    <button className="w-full rounded-xl border p-3 cursor-pointer hover:shadow-2xl" onClick={()=>navigate('/DownloadReceipt')}> 
                        <div className="flex  justify-center items-center">
                            <MdOutlineFileDownload className="text-blue-500 w-6 h-6" />
                        </div>
                            <div>

                                <h1 className="text-sm font-bold mt-2">Download</h1>
                            </div>
                    </button>
         

                    <button className="w-full rounded-xl border cursor-pointer hover:shadow-2xl " onClick={()=>navigate('/SharePage')}> 
                        <div className="flex  justify-center items-center">
                            <IoShareSocialOutline  className="text-green-500 w-6 h-6" />
                            
                        </div>
                            <div>

                                <h1 className="text-sm font-bold mt-2">Share</h1>
                            </div>
                    </button>


                    <button className="w-full rounded-xl border cursor-pointer hover:shadow-2xl " onClick={()=>navigate('/RepeatPayment')}> 
                        <div className="flex justify-center items-center">
                            <BsArrowRepeat  className="text-purple-500 w-6 h-6" />

                        </div>
                            <div>

                                <h1 className="text-sm font-bold mt-2">Repeat</h1>
                            </div>
                    </button>

                </div>
                                    
                <button className="mt-6 p-3 rounded-xl w-full bg-black text-white texy-center text-sm cursor-pointer hover:shadow-2xl" onClick={()=>navigate('/NewPage')}>Done</button>
        </div>
       </>

    )
}

export default PaymentSuccess;