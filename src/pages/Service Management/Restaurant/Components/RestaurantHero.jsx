import React from "react";
import { useNavigate } from "react-router-dom";
export const RestaurantHero = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className=" relative bg-[url('https://media.istockphoto.com/id/1073455468/photo/view-inside-a-bar-no-people.jpg?s=612x612&w=0&k=20&c=srhxpa6pmgfoYZvLyH6Qj7zu7_yoVYwfr8QyjI7frKw=')] w-full lg:h-100 bg-cover bg-center md:h-70">
        <div className="">
          <button
            onClick={() => navigate("")}
            className="rounded-md shadow-2xl p-1.5 bg-gray-50 absolute top-10 right-10 cursor-pointer"
          >
            <i class="ri-folder-image-line"></i> View Photos (6)
          </button>
        </div>

        {/* 4 buttons */}
        <div className="absolute lg:top-40 md:top-20">
          <div className="mx-10 my-3 text-sm">
            <button
              onClick={() => navigate("")}
              className="text-white cursor-pointer bg-orange-500 lg:px-4 lg:py-2 lg:mx-2 rounded-xl md:px-2 md:py-1 md:mx-1"
            >
              <i class="ri-bard-line"></i> Feature
            </button>
            <button className="text-white bg-blue-600 lg:px-4 lg:py-2 rounded-xl lg:mx-2 md:px-2 md:py-1 md:mx-1">
              <i class="ri-verified-badge-line"></i> Verified
            </button>
            <button
              className="text-white bg-green-500 lg:px-4 lg:py-2 rounded-xl lg:mx-2 cursor-pointer  md:px-2 md:py-1 md:mx-1"
              onClick={() => navigate("")}
            >
              <i class="ri-history-line"></i> Open Now
            </button>
            <button className="text-black bg-amber-50 lg:px-4 lg:py-2 rounded-xl lg:mx-2  md:px-2 md:py-1 md:mx-1">
              Restaurants
            </button>
          </div>

          <h1 className="mx-12 my-3 font-bold text-gray-50 lg:text-5xl md:text-4xl">
            The Grand Palace Restraurant
          </h1>

          <div className="flex gap-10 mx-12 text-white">
            <button
              onClick={() => navigate("")}
              className="rounded-lg lg:px-2 md:px-1 text-sm opacity-65 font-bold cursor-pointer bg-gray-500 items-center border border-gray-300"
            >
              ⭐⭐⭐⭐ <i class="ri-star-fill"> 4.5</i>
            </button>

            <div className="flex md:gap-3 md:text-sm lg:gap-10 lg:text-lg">
              <span>
                (1234 <br />
                reviews)
              </span>
              <span>
                <i class="ri-map-pin-line"></i>1.2 km <br /> away
              </span>
              <span>
                <i class="ri-money-dollar-circle-line"></i> $$$ - <br />{" "}
                Restaurant
              </span>
            </div>
          </div>

          {/* bottom main button */}

          <div className="flex lg:gap-2 mx-12 my-3 md:gap-1.5">
            <button
              onClick={() => navigate("")}
              className="text-black bg-white opacity-50 lg:px-4 py-2 md:px-2 rounded-xl cursor-pointer hover:opacity-100 lg:text-lg md:text-sm"
            >
              <i class="ri-send-plane-line"></i>Send Enquiry
            </button>
            <button
              onClick={() => navigate("")}
              className="text-black bg-white opacity-50 lg:px-4 py-2 md:px-2 rounded-xl cursor-pointer hover:opacity-100 lg:text-lg md:text-sm"
            >
              <i class="ri-file-text-line"></i> My Enquiries (1)
            </button>
            <button
              onClick={() => navigate("")}
              className="text-black bg-white opacity-50  lg:px-4 py-2 md:px-2 rounded-xl cursor-pointer hover:opacity-100 lg:text-lg md:text-sm"
            >
              <i class="ri-phone-line"></i> Call Now
            </button>
            <button
              onClick={() => navigate("")}
              className="text-black bg-white opacity-50  lg:px-4 py-2 md:px-2 rounded-xl cursor-pointer hover:opacity-100 lg:text-lg md:text-sm"
            >
              <i class="ri-chat-4-line"></i> Chat
            </button>
            <button
              onClick={() => navigate("")}
              className="text-black bg-white opacity-50  lg:px-4 py-2 md:px-2 rounded-xl cursor-pointer hover:opacity-100 lg:text-lg md:text-sm"
            >
              <i class="ri-send-plane-line"></i> Direction
            </button>
            <button
              onClick={() => navigate("")}
              className="text-black bg-white opacity-50  lg:px-4 py-2 md:px-2 rounded-xl cursor-pointer hover:opacity-100 lg:text-lg md:text-sm"
            >
              <i class="ri-calendar-line"></i> Book Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
