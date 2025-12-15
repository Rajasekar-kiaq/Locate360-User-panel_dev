import React from "react";
import Img from '../../../../../assets/MovieBookingImages/MovieImage.jpeg';
import { FaCheck } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { TbMovie } from "react-icons/tb"; 

const MovieBooking = () => { 
  return (
    <>
      <div className="px-5 text-white bg-gradient-to-r from-violet-800 to-red-500 m-2">
        <div className="pt-6 pb-2 px-6">
           <img src={Img} alt="" className="rounded-xl outline-3 outline-violet-600" /> 
        <button className="bg-violet-600 rounded-md px-2 py-1 my-6 text-sm flex justify-center gap-1">
          <TbMovie className="my-auto text-white" />
          <h3 className="my-auto text-sm font-normal">Now Booking</h3>
        </button>
        <p className="md:text-5xl font-bold text-3xl mb-2">
          The Quantum paradox
        </p>   
        <div className="flex gap-4 my-2">
          <div>
            <button className="bg-violet-600 rounded-md px-2 text-sm">
              Sci-Fi, Thirller
            </button>
          </div>
          <div>2h 30min</div>
          <div>UA</div>
          <div>2025</div>
        </div>
        <div className="pt-2">
          Experience the ultimate cinematic adventure with state-of-the-art
          sound
        </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row mx-4 md:justify-center my-4 gap-4">
        <div className="flex gap-2 ">
          <div className="bg-gray-600 bg-linear-to-r from-black to-white rounded-2xl p-2 ">
            <FaCheck className="text-white text-xs my-auto" />
          </div>
          <h3 className="font-semibold text-sm my-auto">Select Show</h3>
          <IoIosArrowForward className="my-auto" />
        </div>
        <div className="flex gap-2 ">
          <div className="bg-gray-600 bg-linear-to-r from-black to-white rounded-2xl p-2 ">
            <FaCheck className="text-white text-xs my-auto" />
          </div>
          <h3 className="font-semibold text-sm my-auto">Select Seats</h3>
          <IoIosArrowForward className="my-auto" />
        </div>
        <div className="flex gap-2 ">
          <div className="bg-gray-600 bg-linear-to-r from-black to-white rounded-2xl p-2 ">
            <FaCheck className="text-white text-xs my-auto" />
          </div>
          <h3 className="font-semibold text-sm my-auto">Food & Drinks</h3>
          <IoIosArrowForward className="my-auto" />
        </div>
        <div className="flex gap-2 ">
          <div className="bg-gray-300 rounded-2xl p-2 ">
            <FaCheck className="text-gray-600 text-xs my-auto" />
          </div>
          <h3 className="font-semibold text-sm my-auto">Payments</h3>
        </div>
      </div>
      <hr className="text-gray-200 mx-2" />
    </>
  );
};

export default MovieBooking;
