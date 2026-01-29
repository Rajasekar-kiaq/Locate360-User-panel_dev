import React from "react";

import { IoTimeOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const DDCardPage = ({items}) =>{

    const navigate = useNavigate();
    const HandleCard = (id) => navigate(`/ddcard/${id}`)


    return(
        <div>

            <div onClick={()=>HandleCard(items.id)} className=" border ml-2 mr-2 h-80 border-gray-300 rounded-xl mt-8 hover:scale-101">
            
                        <div className="h-40 w-full bg-cover bg-center flex flex-col rounded-t-xl justify-center px-3 text-white"
                                        style={{ backgroundImage: `url(${items.img})` }}>
                                        <div className=" flex flex-col items-end pb-50">
                                            <div className="bg-red-500 px-3 py-1 rounded-md text-white font-bold text-lg "> {items.offer} </div>
                                        </div>
                         </div>
            
                         <div className=" mt-4 px-4 ">
                            <div className=" font-bold text-xl mb-3 h-10"> {items.mname}</div>
                            <div> 
                                
                                <div className=" flex flex-row justify-between"> 
                                    <div className=" text-gray-700 pb-6  ">
                                        <div className="lg:text-sm"> {items.details}</div>
                                        <div className=" ">  <IoTimeOutline className=" display : inline-block " /> {items.date}</div>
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