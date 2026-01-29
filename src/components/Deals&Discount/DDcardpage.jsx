import React from "react";

import { IoTimeOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const DDCardPage = ({items}) =>{

    const navigate = useNavigate();
    const HandleCard = (id) => navigate(`/ddcard/${id}`)


    return(
        <div>

            <div onClick={()=>HandleCard(items.id)} className="w-full border-1 cursor-pointer border-orange-300 rounded-xl min-h-90 hover:scale-101 transition transform duration-300 ease-in-out">
            
                        <div className="w-full h-40 bg-cover bg-center flex flex-col rounded-t-xl justify-center px-6 text-white"
                                        style={{ backgroundImage: `url(${items.img})` }}>
                                        <div className=" flex flex-col items-end pb-26">
                                            <div className="bg-red-500 px-3 py-1 rounded-md text-white font-bold text-lg "> {items.offer} </div>
                                        </div>
                         </div>
            
                         <div className=" mt-4 px-4 ">
                            <div className=" font-bold text-xl mb-3 "> {items.mname}</div>
                            <div> 
                                
                                <div className=" flex flex-row justify-between"> 
                                    <div className=" text-gray-700 pb-6">
                                        <div> {items.details}</div>
                                        <div className="pr-18">  <IoTimeOutline className=" display : inline-block "/> {items.date}</div>
                                    </div>
            
                                    <div className=" mt-2 pb-10 text-gray-800 font-semibold"> {items.coupon}</div>
                                </div>
                            </div> 
                         </div>
            
                    </div>

            
        </div>
    )
}

export default DDCardPage;