import React from "react";
import { useNavigate } from "react-router-dom";

export const RestaurantAboutFeatures = () => {

  const navigate = useNavigate();
  return (
    <>
      {/* Business about content */}

      <div className="bg-white rounded-2xl shadow-md lg:my-5 lg:p-7 md:my-3 md:p-4">
        <div className="flex items-center gap-1.5">
          <span className="text-2xl">
            <i class="ri-information-line"></i>
          </span>
          <h1 className="font-bold lg:text-3xl md:text-2xl"> About this Business </h1>
        </div>

        <p className="my-5 text-gray-500 md:text-sm lg:text-lg">
          Fine dining experience with authentic Indian cuisine and modern
          ambiance.
        </p>
        <span className="text-gray-500 md:text-sm lg:text-lg">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore illo
          voluptatum suscipit corrupti voluptates. Ipsum, molestias ab tempora
          distinctio voluptate minus nemo necessitatibus unde laborum impedit ea
          vero temporibus vel rem consequuntur totam facilis expedita optio
          officiis. Sequi, sed itaque.
        </span>
      </div>

      {/* Feature $ Aminites */}

      <div className="bg-white rounded-2xl shadow-md lg:my-5 lg:p-7 md:my-3 md:p-4">
        <div className="flex items-center gap-1.5">
          <span className="text-2xl">
            <i class="ri-checkbox-circle-line"></i>
          </span>
          <h1 className="font-bold  lg:text-3xl md:text-2xl"> Features & Amenities </h1>
        </div>

        <div className="grid grid-cols-2 lg:gap-1.5 lg:mt-3">
          <div className="bg-gray-50 p-2 m-2 rounded-xl flex gap-1.5 items-center">
            <div className="bg-gray-200 p-1.5 px-2.5 rounded-md ">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <button onClick={()=>navigate('')} className="cursor-pointer"><p> Parking</p></button>
            
          </div>

          <div className="bg-gray-50 p-2 m-2 rounded-xl flex gap-1.5 items-center">
            <div className="bg-gray-200 p-1.5 px-2.5 rounded-md ">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <p onClick={()=>navigate('')} > Wifi</p>
          </div>

          <div className="bg-gray-50 p-2 m-2 rounded-xl flex gap-1.5 items-center">
            <div className="bg-gray-200 p-1.5 px-2.5 rounded-md ">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <button onClick={()=>navigate('')} className="cursor-pointer"><p> Outdoor Seating</p></button>
            
          </div>

          <div className="bg-gray-50 p-2 m-2 rounded-xl flex gap-1.5 items-center">
            <div className="bg-gray-200 p-1.5 px-2.5 rounded-md ">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <button onClick={()=>navigate('')} className="cursor-pointer"><p> Wheelchair Accessible</p></button>
            
          </div>
        </div>
      </div>
    </>
  );
};
