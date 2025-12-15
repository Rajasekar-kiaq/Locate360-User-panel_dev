import React from "react";
export const NavElectricity = () => {
  return (
    <>
      {/* simple navbar */}
      <div className="flex shadow-md h-15 items-center">
        <div className="flex font-semibold ms-10">
          <i class="ri-arrow-left-s-line"></i>
          <p>Back</p>
        </div>
        <div className="flex items-center gap-3 ms-5">
          <div className="text-2xl bg-black bg-linear-to-r from-black-500 to-gray-200 rounded-xl p-1.5 text-white">
            <i class="ri-building-line"></i>
          </div>
          <h1 className="text-xl font-bold">LocalFind</h1>
        </div>
      </div>
    </>
  );
};