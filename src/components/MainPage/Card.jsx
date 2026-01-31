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
            name: "Trusted Reviews",
            details: "Real Feedback from Real Customer"
        },
        {
            icon: <FaRegClock className=" bg-blue-100 display : inline-block text-blue-900 p-2 rounded-lg" size={40} />,
            name: "24/7 Support",
            details: "Allways here when you need us"
        },
        {
           icon: <FaBoltLightning className=" bg-violet-100 display : inline-block text-violet-900 p-2 rounded-lg" size={40} />,
            name: "Instant Booking",
            details: "Book Service with one click"
        },
    ]

    return (
        <div>
            <div className="grid grid-cols-4 grid-cols-1 px-6 bg-gray-50 py-6 gap-6" >
                {data.map((items) => (
                    <div className="flex flex-col text-center md:px-0 lg:px-5 xl:px-13 py-10 border-1 border-gray-100 rounded-lg bg-white hover:shadow-lg">
                        <div>
                          {items.icon} 
                            
                        </div>
                        <div className="font-bold text-lg lg:text-xl pt-3"> {items.name}</div>
                        <div className="text-gray-500 text-xs lg:text-sm px-3">{items.details}</div>
                    </div>
                ))}
            </div>

        </div >
    );

}

export default Card;