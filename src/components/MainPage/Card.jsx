import React from "react";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { FaRegStar } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa6";
import { FaBoltLightning } from "react-icons/fa6";
import KQ_Card from "@/common/kq_components/kq_card/KQ_Card";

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
                    <KQ_Card
                    varient="Card"
                    icon={items.icon}
                    title={items.name}
                    description={items.details}
                    />
                ))}
            </div>

        </div >
    );

}

export default Card;