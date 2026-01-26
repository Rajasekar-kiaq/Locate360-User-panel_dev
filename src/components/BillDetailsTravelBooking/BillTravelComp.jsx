import { outdata } from "@/components/BillDetailsTravelBooking/BillTravelData";
import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";


const BillTravelComp = ({ items }) => {

    const navigate = useNavigate();
    const [data] = useState(outdata);
    const HandleClick = (id) => navigate(`/billdetailstravelbooking/${id}`);

    return (

        <div className="shadow-md m-8 p-5 border rounded-md border-gray-200">
            <div className=" flex flex-row justify-between" >
                <div className=" flex-flex-row justify-between" >
                    <div className="font-bold text-xl display : inline-block mb-1"> {items.title} </div>
                    <p className=" mb-6">{items.details}</p>
                </div>
                <div >
                    <div> <p className=" display : inline-block text-blue-700 "> Explore More  </p> <FaArrowRight className=" display : inline-block text-blue-700 " /></div>
                </div>
            </div>

            <div className="flex flex-col justify-between ml-32 md:flex-row lg:flex-row lg:ml-4">

                {items.data.map((item) => (

                    <div onClick={() => HandleClick(item.name)} className=" flex flex-col gap-2 mb-4 items-center" >
                        <div className={`${item.bg} w-12 rounded-full display : inline-block p-4 font-bold `}> < item.logo /> </div>
                        <div> {item.title} </div>
                        <div> {item.billdetails} </div>
                        <div> {item.logo}</div>
                    </div>

                ))}

            </div>

        </div>


    );
}

export default BillTravelComp;