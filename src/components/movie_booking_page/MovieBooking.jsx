import React from "react";
import Img from "@/assets/movie_booking_images/movie_image.jpeg";
import { TbMovie } from "react-icons/tb";

const MovieBooking = () => {
  return (
    <>
      <div className="md:px-16 px-4 text-white bg-gradient-to-r from-violet-800 to-red-500">
        <div className="pt-6 pb-2">
          <img
            src={Img}
            alt=""
            className="rounded-xl outline-3 outline-violet-600 h-40 w-40"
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
              <button className="bg-violet-600 rounded-md px-2 md:text-sm text-xs">
                Sci-Fi, Thirller
              </button>
            </div>
            <div className="md:text-sm text-xs font-normal my-auto">
              2h 30min
            </div>
            <div className="md:text-sm text-xs font-normal my-auto">UA</div>
            <div className="md:text-sm text-xs font-normal my-auto">2025</div>
          </div>
          <div className="pt-2 font-medium text-sm md:text-lg">
            Experience the ultimate cinematic adventure with state-of-the-art
            sound
          </div>
        </div>
      </div>
    </>
  );
};

export default MovieBooking;
