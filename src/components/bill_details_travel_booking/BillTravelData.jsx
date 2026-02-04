import React from "react";
import { CiMobile2 } from "react-icons/ci";
import { MdOutlineElectricBolt } from "react-icons/md";
import { TbDeviceTvOld } from "react-icons/tb";
import { IoWaterOutline } from "react-icons/io5";
import { BsFire } from "react-icons/bs";
import { AiOutlineInsurance } from "react-icons/ai";
import { MdOutlineFlight } from "react-icons/md";
import { LuBus } from "react-icons/lu";
import { LuHotel } from "react-icons/lu";
import { FaCarSide } from "react-icons/fa";
import { IoMdTrain } from "react-icons/io";
import { FaMobileAlt } from "react-icons/fa";


export const outdata = [
  {
    id: 1,
    title: "Bills & Recharge",
    details: "Pay Your bills & Recharge instantly with locate360 " ,
    data: [
      {
        id: 1,
        name: "Electricity",
        logo: MdOutlineElectricBolt,
        bg: "bg-orange-200 text-orange-900",
        route : "/electricity",
      },
      {
        id: 2,
        name: "DTH",
        logo: TbDeviceTvOld,
        bg: "bg-violet-200 text-violet-900",
        route : "/dth",
      },
      {
        id: 3,
        name: "Water",
        logo: IoWaterOutline,
        bg: "bg-blue-200 text-blue-900",
        route : "/water",
      },
      {
        id: 4,
        name: "Gas",
        logo: BsFire,
        bg: "bg-red-200 text-red-900",
        route : "/gas",
      },
      {
        id: 5,
        name: "Insurance",
        logo: AiOutlineInsurance,
        bg: "bg-violet-300 text-violet-900",
        route : "/insurance",
      }]
  },
  {
    id: 2,
    title: "Travel & Booking",
    details: "Instant ticket booking for your Best Travel Experience ",
    data: [
      {
        name: " Flight ",
        type:"flight",
        billdetails: "Powered by EaseMyTrip.com",
        logo: MdOutlineFlight,
        bg: "bg-blue-200 text-blue-900",
        route :"/bookingpage",
      },
      {
        name: "Bus",
        type:"bus",
        billdetails: "Affordable Rides",
        logo: LuBus,
        bg: "bg-orange-200 text-orange-900",
        route :"/bookingpage",
      },
      {
        name: "Train",
        billdetails: "Book Train Tickets",
        logo: IoMdTrain,
        bg: "bg-green-200 text-green-900",
        route :"/comingsoon",
      },
      {
        name: "Hotel",
        type:"hotel",
        billdetails: "Budget-Friendly Stay",
        logo: LuHotel,
        bg: "bg-pink-200 text-pink-900",
        route :"/bookingpage",
      },
      {
        name: "Car Rentals",
        billdetails: "Drive Easy AnyWhere",
        logo: FaCarSide,
        bg: "bg-violet-200 text-violet-900",
        route :"/comingsoon",
      }

    ]
  },
  
];


