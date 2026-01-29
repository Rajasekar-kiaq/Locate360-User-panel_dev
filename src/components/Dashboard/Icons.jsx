import React from "react";
import { IoRestaurantOutline } from "react-icons/io5";
import { FaBuilding } from "react-icons/fa6";
import { WiStars } from "react-icons/wi";
import { IoHome } from "react-icons/io5";
import { CgCap } from "react-icons/cg";
import { FaCarSide } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";
import { GiHealthPotion } from "react-icons/gi";
import { GiGraduateCap } from "react-icons/gi";
import { IoIosFitness } from "react-icons/io";
import { MdPets } from "react-icons/md";
import { MdEventNote } from "react-icons/md";
import { MdOutlineFlight } from "react-icons/md";
import { FaMusic } from "react-icons/fa6";
import { GoLaw } from "react-icons/go";
import { CiBank } from "react-icons/ci";
import { MdOutlineRealEstateAgent } from "react-icons/md";
import { MdMoreHoriz } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Icons = () => {

    const navigate = useNavigate();

    const data = [
        {
            icon: <IoRestaurantOutline className=" bg-orange-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Restaurants",
            navi: "/allservices/restaurentservicecategory"
        },
        {
            icon: <FaBuilding className=" bg-blue-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Hotels",
            navi: "/comingsoon",


        },
        {
            icon: <WiStars className=" bg-pink-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Beauty & SPA",
            navi: "/comingsoon",
        },
        {
            icon: <IoHome  className=" bg-green-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Home Services",
            navi: "/comingsoon",
        },
        {
            icon: <CgCap className=" bg-yellow-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Contractors",
            navi: "/comingsoon",
        },
        {
            icon: <FaCarSide className=" bg-red-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Auto Services",
            navi: "/comingsoon",
        },
        {
            icon: <FaShoppingBag className=" bg-violet-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Shopping",
            navi: "/comingsoon",
        },
        {
            icon: <GiHealthPotion className=" bg-pink-700 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Health",
            navi: "/comingsoon",
        },
        {
            icon: <GiGraduateCap className=" bg-violet-700 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Education",
            navi: "/comingsoon",
        },
        {
            icon: <IoIosFitness className=" bg-teal-400 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Fitness",
            navi: "/comingsoon",
        },
        {
            icon: <MdPets className=" bg-yellow-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Pets",
            navi: "/comingsoon",
        },
        {
            icon: <MdEventNote className=" bg-cyan-400 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Events",
            navi: "/comingsoon",
        },
        {
            icon: <MdOutlineFlight className=" bg-blue-600 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Travel",
            navi: "/billtravelbooking"
        },
        {
            icon: <FaMusic className=" bg-purple-400 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Entertainment",
            navi: "/comingsoon",
        },
        {
            icon: <GoLaw className=" bg-gray-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Legal",
            navi: "/comingsoon",
        },
        {
            icon: <CiBank className=" bg-green-700 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Financial",
            navi: "/comingsoon",
        },
        {
            icon: <MdOutlineRealEstateAgent className=" bg-amber-700 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "Real Estate",
            navi: "/comingsoon",
        },
        {
            icon: <MdMoreHoriz className=" bg-gray-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
            name : "more",
            navi : "/allservices",
        },

    ]
    return(
      <div>

        <div className="grid grid-cols-3 lg:grid-cols-9 md:grid-cols-5 ">
            {
                data.map((items)=>(
                    <div onClick ={ () => navigate(items.navi)}className="flex flex-col p-6 cursor-pointer font-semibold text-center gap-2 transition transform duration-500 hover:scale-110">
                        <div className=""> {items.icon }</div>
                        <div>{items.name}</div>
                    </div>
                ))
            }
        </div>
      </div>  
    );
}

export default Icons;