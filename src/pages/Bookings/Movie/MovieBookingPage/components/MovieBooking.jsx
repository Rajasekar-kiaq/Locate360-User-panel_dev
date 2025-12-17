import React from "react";
import { useNavigate } from "react-router-dom";
import Img from "@/assets/Images/MovieBookingImages/MovieImage.jpeg";
import { FaCheck } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { TbMovie } from "react-icons/tb";

const MovieBooking = () => {
  
  const navigate = useNavigate();

  return (
    <>
      <div className="w-full">
        <div className="md:px-5 px-2 text-white bg-gradient-to-r from-violet-800 to-red-500">
          <div className="pt-6 pb-2 md:px-6 px-2">
            <img
              src={Img}
              alt=""
              className="rounded-xl outline-3 outline-violet-600"
            />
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
          <button className="flex gap-2 ">
            <div className="bg-gray-800 rounded-2xl p-2 ">
              <FaCheck className="text-white text-xs my-auto" />
            </div>
            <div
              onClick={() => navigate("/selectShow")} //Navigate to Select Show Page
              className="font-semibold text-sm my-auto"
            >
              Select Show
            </div>
            <IoIosArrowForward className="my-auto" />
          </button>
          <button
            onClick={() => navigate("/selectSeats")} //Navigate to Select Seats Page
            className="flex gap-2 "
          >
            <div className="bg-gray-800 rounded-2xl p-2 ">
              <FaCheck className="text-white text-xs my-auto" />
            </div>
            <h3 className="font-semibold text-sm my-auto">Select Seats</h3>
            <IoIosArrowForward className="my-auto" />
          </button>
          <button
            onClick={() => navigate("/foodDrinks")}
            className="flex gap-2 "
          >
            <div className="bg-gray-800 rounded-2xl p-2 ">
              <FaCheck className="text-white text-xs my-auto" />
            </div>
            <h3 className="font-semibold text-sm my-auto">Food & Drinks</h3>
            <IoIosArrowForward className="my-auto" />
          </button>
          <button
            onClick={() => navigate("/payments")} //Navigate to Payments Page
            className="flex gap-2 "
          >
            <div className="bg-gray-300 rounded-2xl p-2 ">
              <FaCheck className="text-gray-600 text-xs my-auto" />
            </div>
            <h3 className="font-semibold text-sm my-auto">Payments</h3>
          </button>
        </div>
        <hr className="text-gray-200 md:mx-6 mx-2" />
      </div>
    </>
  );
};

export default MovieBooking;
