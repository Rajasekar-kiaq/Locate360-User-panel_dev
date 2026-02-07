import { outdata } from "@/components/bill_details_travel_booking/BillTravelData";
import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";


const BillTravelComp = ({ items }) => {

    const navigate = useNavigate();
    const [data] = useState(outdata);
    // const HandleClick = (id) => navigate(`/billtravelbooking/${id}`);
    const HandleClick = (item) => navigate(item.route,{state:{type:item.type}});

    return (

        <div className="shadow-md m-8 p-5 border rounded-md border-gray-200">
            <div className=" flex flex-row justify-between" >
                <div className=" flex-flex-row justify-between" >
                    <div className="text-2xl font-bold display : inline-block mb-1"> {items.title} </div>
                    <p className=" mb-6">{items.details}</p>
                </div>
                <div >
                    <div> <p className=" display : inline-block text-blue-700 cursor-pointer"> Explore More  </p> <FaArrowRight className=" display : inline-block text-blue-700 " /></div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-3 justify-around ">

                {items.data.map((item) => (

                    // <div onClick={() => HandleClick(item.route)} className=" hover:scale-105  cursor-pointer w-60 flex flex-col gap-2 mb-4  items-center" >
                    <div onClick={() => HandleClick(item)} className=" hover:scale-105  cursor-pointer w-60 flex flex-col gap-2 mb-4  items-center" >
                        <div className={`${item.bg} w-12 rounded-full display : inline-block p-4 font-bold `}> < item.logo /> </div>
                        <div> {item.title} </div>
                        <div className="text-lg font-semibold"> {item.name}</div>
                        <div> {item.billdetails} </div>
                        <div className="items-center"> {item.logo}</div>
                    </div>

                ))}

            </div>

        </div>


    );
}

export default BillTravelComp;