import React from "react";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { FaRegStar } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa6";
import { FaBoltLightning } from "react-icons/fa6";

const Card = () => {

    const data = [
        {
            icon: <RiVerifiedBadgeFill className=" bg-green-100 display : inline-block text-green-900 p-2 rounded-lg" size={40} />,
            name: "Verified Bussines",
            details: "All Listings Thoroughly Verified"
        },
        {
            icon: <FaRegStar className=" bg-orange-100 display : inline-block text-orange-900 p-2 rounded-lg" size={40} />,
            name: "Verified Bussines",
            details: "All Listings Thoroughly Verified"
        },
        {
            icon: <FaRegClock className=" bg-blue-100 display : inline-block text-blue-900 p-2 rounded-lg" size={40} />,
            name: "Verified Bussines",
            details: "All Listings Thoroughly Verified"
        },
        {
           icon: <FaBoltLightning className=" bg-violet-100 display : inline-block text-violet-900 p-2 rounded-lg" size={40} />,
            name: "Verified Bussines",
            details: "All Listings Thoroughly Verified"
        },
    ]

    return (
        <div>
            <div className=" flex flex-row px-6  bg-gray-50 py-6 gap-6" >
                {data.map((items) => (
                    <div className="flex flex-col text-center px-14 py-10 border-1 border-gray-100 rounded-lg bg-white hover:shadow-lg">
                        <div>
                          {items.icon} 
                            
                        </div>
                        <div className="font-semibold text-xl "> {items.name}</div>
                        <div className="text-gray-500 text-sm">{items.details}</div>
                    </div>
                ))}
            </div>

        </div >
    );

}

export default Card;