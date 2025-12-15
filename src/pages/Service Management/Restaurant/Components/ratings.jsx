import React from "react";
export const Rating = () => {
  return (
    <div className="mt-4 p-4 shadow-lg rounded-2xl bg-white w-full">
      <div className="flex items-center justify-between gap-10 text-xl font-bold">
        ⭐ Customer Reviews
        <div className="p-3 shadow-xl rounded-md bg-amber-10 text-dark font-medium text-base cursor-pointer">
          {" "}
          write a review
        </div>
      </div>

      <div className="mt-3 p-2 w-full shadow-lg rounded-md bg-blue-100 ">
        <div className="mt-3 text-center text-5xl font-bold">4.5</div>
        <div className="mt-2 text-center text-gray-400 text-2xl">⭐⭐⭐⭐<i class="ri-star-fill"></i></div>
        <p className="text-gray-600 text-center">based on 234</p>
        <p className="text-gray-600 text-center">reviews</p>

        <div className="mt-5 ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">5⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: "70%" }}
            ></div>
          </div>
          <h3 className="w-10 text-gray-500">164</h3>
        </div>

        <div className="mt-5  ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">4⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: "23%" }}
            ></div>
          </div>
          <h3 className="w-10 text-gray-500">47</h3>
        </div>

        <div className="mt-5 ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">3⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div className="bg-black h-2 rounded" style={{ width: "7%" }}></div>
          </div>
          <h3 className="w-10 text-gray-500">16</h3>
        </div>

        <div className="mt-5 ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">2⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: "2.5%" }}
            ></div>
          </div>
          <h3 className="w-10 text-gray-500">5</h3>
        </div>

        <div className="mt-5 ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">1⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: "1.5%" }}
            ></div>
          </div>
          <h3 className="w-10 text-gray-500">2</h3>
        </div>
      </div>
    </div>
  );
};
