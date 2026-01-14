import React, { useState } from "react";
import { FaRegClock } from "react-icons/fa";
import { MdContentCopy } from "react-icons/md";
import { IoShareSocialOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const DDCardsList = ({items}) =>{

    const navigate = useNavigate();
    const HandleRedeem = (id) => navigate(`/ddcard/${id}`);
    const HandleShare = (id) => navigate(`/ddcardshare/${id}`);

    const [coupon, setcoupon] = useState("");
    
    const HandleCopy = (coupon) =>{
            setcoupon(coupon);
            console.log(coupon);
        }
    


    return(
        <div className=" flex flex-row gap-6 justify-center mb-4 border-1 border-gray-200 p-3 mt-6 shadow-lg hover:scale-101 bg-gray-200" > 

            <div className=" shadow-md border-1 border-gray-300 rounded-md w-90 mt-4 hover:scale-101">
            
                                    <div className="h-40 w-90 rounded-lg bg-cover bg-center flex flex-col justify-center p-6 text-white  bg-gradient-to-br from-orange-500 to-orange-700">    
            
                                        <div className="flex flex-col gap-12 justify-around">
                                            <div>
                                                <p className="bg-gray-200 text-center text-sm opacity-50 text-black w-32 rounded-lg">{items.name}</p>
                                                <p className="font-bold text-2xl">{items.offer}</p>
                                            </div>
                                            <div> 
                                                <p> <FaRegClock className=" display : inline-block" /> Valid Till </p>
                                            </div>
                                            </div>
                                       </div>
            </div>

            <div className="mt-4">  
                                    <div className="text-gray-700 ml-4 ">
                                          <p> {items.details} </p>
                                    </div>
            
            
                                     <div>
            
                                   <div className=" flex flex-row justify-between rounded-md bg-gray-200 ml-4 py-1 mt-2 border-2 border-gray-500 w-82 px-4">
                                      <div>
                                        <p> Coupon Code </p>
                                        <p className=" font-semibold text-lg"> {items.coupon}</p>
                                      </div>
                                      <div  onClick={() => HandleCopy(items.coupon)} className=" mt-2">
                                          <p> <MdContentCopy className=" display : inline-block"/> Copy </p>
                                      </div>
                                    </div>
            
            
                                    <div onClick = {() => HandleShare(items.id)} className=" flex flex-row justify-between w-88 pb-2 ">
            
                                        <button className=" bg-black text-white ml-4 mt-4 w-70 py-2 rounded-xl text-lg hover:scale-101" onClick = { () => {HandleRedeem(items.id)}} > Redeem Now  </button>  
                                        <div className=" mt-4 mr-2">  <IoShareSocialOutline className=" display : inline-block  w-10 h-10 p-2 border-1 rounded-full"/>
                                        </div>
                                    
                                    </div>
            
                                    <div>
            
                                    </div>
            
                                    </div>
            </div>
            
                                 </div>

    )
}

export default DDCardsList;