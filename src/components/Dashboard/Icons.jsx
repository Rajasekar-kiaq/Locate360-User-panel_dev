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
import KQ_Button from "@/common/kq_components/kq_button/KQ_Button";

const Icons = () => {
  const navigate = useNavigate();

  const data = [
    {
      id: 1,
      icon: <IoRestaurantOutline   className=
        " bg-orange-500 text-white rounded-full w-12 h-12 p-3 display : inline-block" />,
    
      name: "Restaurants",
      navi: "/allservices/restaurentservicecategory",
    },
           {id:2,
                icon: <FaBuilding className=" bg-blue-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Hotels",
                navi: "/comingsoon",
    
    
            },
            {id:3,
                icon: <WiStars className=" bg-pink-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Beauty & SPA",
                navi: "/comingsoon",
            },
            {id:4,
                icon: <IoHome  className=" bg-green-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Home Services",
                navi: "/comingsoon",
            },
            {id:5,
                icon: <CgCap className=" bg-yellow-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Contractors",
                navi: "/comingsoon",
            },
            {id:6,
                icon: <FaCarSide className=" bg-red-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Auto Services",
                navi: "/comingsoon",
            },
            {id:7,
                icon: <FaShoppingBag className=" bg-violet-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Shopping",
                navi: "/comingsoon",
            },
            {id:8,
                icon: <GiHealthPotion className=" bg-pink-700 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Health",
                navi: "/comingsoon",
            },
            {id:9,
                icon: <GiGraduateCap className=" bg-violet-700 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Education",
                navi: "/comingsoon",
            },
            {id:10,
                icon: <IoIosFitness className=" bg-teal-400 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Fitness",
                navi: "/comingsoon",
            },
            {id:11,
                icon: <MdPets className=" bg-yellow-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Pets",
                navi: "/comingsoon",
            },
            {id:12,
                icon: <MdEventNote className=" bg-cyan-400 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Events",
                navi: "/comingsoon",
            },
            {id:13,
                icon: <MdOutlineFlight className=" bg-blue-600 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Travel",
                navi: "/billtravelbooking"
            },
            {id:14,
                icon: <FaMusic className=" bg-purple-400 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Entertainment",
                navi: "/comingsoon",
            },
            {id:15,
                icon: <GoLaw className=" bg-gray-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Legal",
                navi: "/comingsoon",
            },
            {id:16,
                icon: <CiBank className=" bg-green-700 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Financial",
                navi: "/comingsoon",
            },
            {id:17,
                icon: <MdOutlineRealEstateAgent className=" bg-amber-700 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "Real Estate",
                navi: "/comingsoon",
            },
            {id:18,
                icon: <MdMoreHoriz className=" bg-gray-500 text-white rounded-full w-12 h-12 p-3 display : inline-block "/>,
                name : "more",
                navi : "/allservices",
            },
  ];
  return (
    <div>
      <div className="grid grid-cols-3 lg:grid-cols-9 md:grid-cols-5 ">
        {data.map((items) => (
          <KQ_Button
          varient="Icons"
            key={items.id}
            type="next"
            name={items.name}
            icon={items.icon}
            onClick={() => navigate(items.navi)}
          />
        ))}
      </div>
    </div>
  );
};

export default Icons;
