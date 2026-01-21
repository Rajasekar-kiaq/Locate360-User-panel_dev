import React from "react";
<<<<<<< HEAD
import { useState } from "react";
import { LuCoffee } from "react-icons/lu";

const FoodBeverages = (data) => {
 
  const [count, setCount] = useState(0);

  const handleAddCount = () => {
    setCount(1);
  };

  const increaseCount = () => {
    setCount((prevCount) => Math.max(0, prevCount + 1));
  };

  const decreaseCount = () => {
    setCount((prevCount) => Math.max(0, prevCount - 1));
  };
  const Icon = data.icon;

  return (
    <>
      <div>
            <div className="flex flex-col justify-center items-center md:mx-4 mx-2">
              <div className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
                <div className="flex justify-start">
                  <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
                    <Icon className="h-5 w-6 mx-2 my-2 text-orange-600" />
                  </div>
                  <div className="md:px-2 py-2">
                    <h2 className="font-bold text-xs md:text-sm">
                      {data.name}
                    </h2>
                    <h2 className="font-bold text-xs md:text-sm">
                      {data.price}
                    </h2>
                    <h2 className="font-bold text-xs md:text-sm">
                      {data.items}
                    </h2>
                  </div>
                </div>
                <div className="my-auto mx-2">
                  {count === 0 ? (
                    <button
                      onClick={handleAddCount}
                      className="font-medium cursor-pointer bg-gray-800 hover:bg-black rounded-2xl text-white text-xs md:text-sm px-2 md:px-4 py-1"
                    >
                      add
                    </button>
                  ) : (
                    <div className="flex justify-between my-auto mx-2 h-6 bg-gray-200 rounded-lg">
                      <button
                        onClick={decreaseCount}
                        className="text-sm font-medium md:px-4 px-2"
                      >
                        -
                      </button>
                      <span className="md:text-sm text-xs font-medium my-auto">
                        {count}
                      </span>
                      <button
                        onClick={increaseCount}
                        className="text-sm font-medium md:px-4 px-2"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
=======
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
>>>>>>> 20b88eb8973951fc19d2fbaaf9275fe683ef6e46
      </div>
    </>
  );
};

export default FoodBeverages;
