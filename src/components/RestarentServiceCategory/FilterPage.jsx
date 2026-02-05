import { useState } from "react";
import { CiFilter } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa";
import { GoVerified } from "react-icons/go";

const FilterPage = ({ setClicked,clicked,setFilterRating,setFilterPrice,setFilterVisible,filterVisible}) => {
  const handleCategory = (value) => {
    setClicked((prev) => (prev === value ? "" : value));
  };
const [click,setClick]=useState("")
const [clickPrice,setPriceClick]=useState("")
  const handleCancel = () => {
    //  setClicked("");
    setFilterPrice("");
    setFilterRating("");
    setPriceClick("")
    setClick("")
  };

  const Ratings = ["4.5", "4", "3.5", "3"];

  const Categories = [
    { name: "Restaurants", result: "15420" },
    { name: "Hotels", result: "8932" },
    { name: "Home Services", result: "12341" },
    { name: "Contractors", result: "7854" },
    { name: "Auto Services", result: "9821" },
    { name: "Beauty & Spa", result: "11234" },
  ];

  return (
    <div className="mt-4 w-full rounded-2xl bg-white p-4 max-md:p-2 shadow-lg ">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 max-md:gap5">
          <CiFilter className="text-2xl max-md:text-lg" />
          <h1 className="text-xl font-bold sm:text-2xl">Filters</h1>
        </div>

        <button
          onClick={handleCancel}
          className="rounded-lg border px-3 md:px-1 py-1 cursor-pointer text-sm font-semibold hover:bg-gray-100"
        >
          Clear All
        </button>
      </div>

      <h2 className="mt-6 font-bold">Categories</h2>

      <div className="mt-3 space-y-2" >
        {Categories.map((item) => (
          <label
            key={item.name}
            className="flex max-md:flex-col max-md:items-start  max-sm:flex-row max-sm:justify-between  cursor-pointer items-center justify-between rounded-xl p-3 hover:bg-gray-50"
          >
            <div className="flex items-center gap-3" >
              <input
                type="radio"
                checked={clicked === item.name}
                onChange={() =>
                    {handleCategory(item.name)
                          setFilterVisible(!filterVisible)
                    }}
                className="h-4 w-4 accent-blue-600"
              />
              <span className="lg:text-sm md:text-xs sm:text-base">{item.name}</span>
            </div>
            <span className="text-sm text-gray-500 min-md:ml-6 max-md:ml-4">{item.result}</span>
          </label>
        ))}
      </div>

      <h2 className="mt-8 font-bold">Minimum Rating</h2>

      <div className="mt-3 grid grid-cols-1 gap-3 max-md:grid-cols-2 max-sm:grid-cols-4 ">
        {Ratings.map((rating) => (
          <button
            key={rating}
            onClick={() =>{ setFilterRating(rating)
              setClick(rating)
            }}
            className={`flex items-center cursor-pointer justify-center gap-1 rounded-xl py-3 font-bold shadow  ${click===rating ? "bg-gray-300":"bg-gray-50"}
            `}>
            ⭐ {rating}+
          </button>
        ))}
      </div>
      <h2 className="mt-8 font-bold">Price Range</h2>

      <div className="mt-3 grid grid-cols-2 gap-3 max-sm:grid-cols-4">
        {["$", "$$", "$$$", "$$$$"].map((price) => (
          <button
            key={price}
            onClick={() => {setFilterPrice(price)
              setPriceClick(price)
            }}
            className={`rounded-xl border cursor-pointer py-2 font-bold  ${clickPrice===price?"bg-gray-300":"bg-gray-50"}
            `}>
            {price}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        <div className="flex items-center gap-3">
          <FaRegClock className="text-green-500" />
          <span className="font-bold">Open Now</span>
        </div>

        <div className="flex items-center gap-3">
          <GoVerified className="text-blue-600" />
          <span className="font-bold">Verified Only</span>
        </div>
      </div>
    </div>
  );
};

export default FilterPage;