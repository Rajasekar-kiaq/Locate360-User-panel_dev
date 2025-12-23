import React from "react";
import { useNavigate } from "react-router-dom";
export const RestaurantNavbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="bg-white shadow-md py-3 w-full">
      {/* Nav first part */}
      <div className="max-w-7xl mx-auto flex items-center justify-between px-2">
        <div className="flex gap-7 mx-2">
          <div className="flex items-center">
            <i class="ri-arrow-drop-left-line"></i>
            <button
              className="text-md font-bold"
              onClick={() => navigate("")}
            >
              Back to Result
            </button>
          </div>
          {/* Logo Section */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl ps-2.5 pt-1.5 text-xl bg-gray-200">
              <i class="ri-building-line"></i>
            </div>
            <button className="font-bold text-xl text-black" onClick={()=>navigate("/")}>Locate 360</button>
          </div>
        </div>

        {/* Nav Buttons */}
        <div className="flex items-center gap-6 mx-2  text-sm ">
          <button
            className="bg-orange-500 text-white px-6 py-2.5 rounded-xl"
            onClick={() => alert("Page Saved")}
          >
            <i class="ri-poker-hearts-fill"></i> Saved
          </button>
          <button className=" text-black px-3 py-1.5 rounded-full border border-gray-100 transition">
            <i class="ri-share-fill"></i> Share
          </button>
        </div>
      </div>
    </nav>
  );
};
