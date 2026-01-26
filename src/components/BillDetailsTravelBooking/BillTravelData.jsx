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
    title: "Travel & Booking",
    details: "Instant ticket booking for your Best Travel Experience ",
    data: [
      {
        name: " flight ",
        billdetails: "Powered by EaseMyTrip.com",
        logo: MdOutlineFlight,
        bg: "bg-blue-200 text-blue-900",
      },
      {
        name: "Bus",
        billdetails: "Affordable Rides",
        logo: LuBus,
        bg: "bg-orange-200 text-orange-900"
      },
      {
        name: "Train",
        billdetails: "Book Train Tickets",
        logo: IoMdTrain,
        bg: "bg-green-200 text-green-900"
      },
      {
        name: "Hotel",
        billdetails: "Budget-Friendly Stay",
        logo: LuHotel,
        bg: "bg-pink-200 text-pink-900"
      },
      {
        name: "Car Rentals",
        billdetails: "Drive Easy AnyWhere",
        logo: FaCarSide,
        bg: "bg-violet-200 text-violet-900",
      }


    ]
  },
  {
    id: 2,
    title: "Bills & Recharge",
    details: "Pay Your bills & Recharge instantly with localFind ",
    data: [
       {
        id: 1,
        name: "mobile",
        title: "Mobile",
        logo: FaMobileAlt,
        bg: "bg-green-200 text-green-900",
      },
      {
        id: 2,
        name: "electricity",
        title: "Electricity",
        logo: MdOutlineElectricBolt,
        bg: "bg-orange-200 text-orange-900",
      },
      {
        id: 3,
        name: "dth",
        title: "DTH",
        logo: TbDeviceTvOld,
        bg: "bg-violet-200 text-violet-900",
      },
      {
        id: 4,
        name: "water",
        title: "Water",
        logo: IoWaterOutline,
        bg: "bg-blue-200 text-blue-900",
      },
      {
        id: 5,
        name: "gas",
        title: "Gas",
        logo: BsFire,
        bg: "bg-red-200 text-red-900",
      },
      {
        id: 6,
        name: "insurance",
        title: "Insurance",
        logo: AiOutlineInsurance,
        bg: "bg-violet-300 text-violet-900",
      }]
  },
];


