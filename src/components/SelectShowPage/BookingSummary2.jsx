import React from 'react'
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { FaCheck } from "react-icons/fa6";

const BookingSummary2 = ({ selectedseats }) => {
  return (
    <div>
      <hr className="text-gray-400 mx-4 my-4" />
      <div className="font-bold text-2xl">
        Selected Seats ({selectedseats.length})
      </div>
      <div className="text-gray-600">
        Selected Seats: {selectedseats.join(", ")}
      </div>
      <div className="flex gap-2">
        Tickets :<div> {selectedseats.length}</div>
      </div>
      <hr className=" text-gray-400" />

    </div>
  )
}

export default BookingSummary2;
