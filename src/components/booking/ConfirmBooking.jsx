import React from "react";
import { BsDownload } from "react-icons/bs";
import { FaCheck } from "react-icons/fa6";
import { IoMdShare } from "react-icons/io";
import { useLocation, useNavigate } from "react-router-dom";

const ConfirmBooking = () => {
  const { state } = useLocation();
  const navigate =useNavigate();

  const handleDone = () => {
    navigate("/ViewTicket");
  };
  return (
    <>
      <div className="bg-gray-100 p-6">
        <div className="bg-white w-full shadow-lg p-5 rounded-2xl">
          <div className="flex flex-col items-center text-center">
            <p>
              <FaCheck className="text-green-600 bg-green-200 rounded-full h-15 w-15 p-3" />
            </p>
            <h1 className="text-2xl font-bold">Booking Confirmed!</h1>
            <p className="text-md text-gray-400">
              Your ticket was booked successfully
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 my-6">
            <h2 className="font-semibold mb-3">Ticket Details</h2>
            <div className="grid grid-cols-2 gap-y-3 text-sm">
              <p className="text-gray-500">Booking ID</p>
              <p className="text-right font-semibold">{state?.bookingId}</p>

              <p className="text-gray-500">Passenger</p>
              <p className="text-right font-semibold capitalize">{state?.passenger}</p>

              <p className="text-gray-500">Travel</p>
              <p className="text-right font-semibold">{state?.flightName || state?.hotelName || state?.busName}</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button onClick={handleDone} className="flex-1 border border-gray-400 rounded-lg py-1 flex items-center justify-center gap-2 font-semibold cursor-pointer">
              <BsDownload className="w-5 h-5" />
              Download
            </button>
            <button onClick={handleDone} className="flex-1 border border-gray-400 rounded-lg py-1 flex items-center justify-center gap-2 font-semibold cursor-pointer">
              <IoMdShare className="w-5 h-5" />
              Share
            </button>
          </div>

          <button onClick={()=>navigate("/billtravelbooking/bookingpage")} className="w-full bg-black text-white rounded-lg my-4 p-1.5 font-semibold cursor-pointer">
            Done
          </button>
        </div>
      </div>
    </>
  );
};

export default ConfirmBooking;
