import React from "react";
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


const BillTravelData = [


        {
          id : 0,
          name: " flight ",
          billdetails: "Powered by EaseMyTrip.com",
          logo: MdOutlineFlight,
          bg : "bg-blue-200 text-blue-900", 
        },
        {
          id : 1,
          name: "Bus",
          billdetails: "Affordable Rides",
          logo: LuBus,
          bg : "bg-orange-200 text-orange-900"
        },
        {
          id : 2,
          name: "Train",
          billdetails: "Book Train Tickets",
          logo: IoMdTrain,
          bg : "bg-green-200 text-green-900"
        },
        {
          id : 3,
          name: "Hotel",
          billdetails: "Budget-Friendly Stay",
          logo: LuHotel,
          bg : "bg-pink-200 text-pink-900"
        },
        {
          id : 4,
          name: "Car Rentals",
          billdetails: "Drive Easy AnyWhere",
          logo: FaCarSide,
          bg : "bg-violet-200 text-violet-900",
        }
   
        // mainname : "Travel Booking ",
        // details : " Pay Your Travel Booking instantly with locate360"


]

export default BillTravelData;