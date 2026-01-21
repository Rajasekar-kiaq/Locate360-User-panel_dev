import React, { useState } from "react";
import { FaLessThan } from "react-icons/fa6";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { CiMobile2 } from "react-icons/ci";
import { MdOutlineElectricBolt } from "react-icons/md";
import { TbDeviceTvOld } from "react-icons/tb";
import { IoWaterOutline } from "react-icons/io5";
import { BsFire } from "react-icons/bs";
import { AiOutlineInsurance } from "react-icons/ai";
import { FaArrowRight } from "react-icons/fa6";
import { MdOutlineFlight } from "react-icons/md";
import { LuBus } from "react-icons/lu";
import { LuHotel } from "react-icons/lu";
import { FaCarSide } from "react-icons/fa";
import { IoMdTrain } from "react-icons/io";
import { CiLocationOn } from "react-icons/ci";

import BillTravelData from "@/components/BillDetailsTravelBooking/BillTravelData";
import BillTravelComp from "@/components/BillDetailsTravelBooking/BillTravelComp";



const BillDetailsTravelBooking = () => {

    const [data] = useState(BillTravelData);

    return (

        <div className=" shadow-md m-12 p-4 border rounded-md border-gray-200">

            <div>

            <div className=" flex flex-row justify-between" >
                <div className=" flex-flex-row justify-between" >
                    <div className="font-bold text-xl display : inline-block mb-1"> Bill details </div>
                </div>
                <div >
                    <div> <p className=" display : inline-block text-blue-700 "> Explore More  </p> <FaArrowRight className=" display : inline-block text-blue-700 " /></div>
                </div>
            </div>

            <p className=" mb-4">  Pay Your bills & Recharge instantly with localFind </p>

            <div className="flex flex-row justify-between ml-32 lg:flex-row lg:ml-4">
                {
                    data.map((items) => (
                        <BillTravelComp key={items.id} item={items} />
                    ))
                }
            </div>
            </div>
        </div>
        
    );
}

export default BillDetailsTravelBooking;