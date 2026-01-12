import React from "react";
import { LuPopcorn } from "react-icons/lu";
import { useState } from "react";

const FoodBeverages = (data) => {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col justify-center items-center md:mx-4 mx-2">
        <div className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
          <div className="flex justify-start">
            <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
              <LuPopcorn className="h-5 w-6 mx-2 my-2 text-orange-600" />
            </div>
            <div className="md:px-2 py-2">
              <h2 className="font-bold text-xs md:text-sm">{data.name}</h2>
              <h2 className="font-bold text-xs md:text-sm">{data.price}</h2>
              <h2 className="font-bold text-xs md:text-sm">{data.items}</h2>
            </div>
          </div>
          <div className="flex justify-between my-auto mx-4 h-6 bg-gray-200 rounded-lg">
            <button
              onClick={() =>
                setCount((prevCount) => Math.max(0, prevCount - 1))
              }
              className="text-sm font-medium md:px-4 px-1"
            >
              -
            </button>
            <span className="md:text-sm px-1 text-xs font-medium my-auto">
              {count}
            </span>
            <button
              onClick={() =>
                setCount((prevCount) => Math.max(0, prevCount + 1))
              }
              className="text-sm font-medium md:px-4 px-1"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FoodBeverages;
