import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import MovieBooking from "./components/MovieBooking";
import FoodBeverages from "./components/FoodBeverages";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { LuPopcorn } from "react-icons/lu";
// import { LuCoffee } from "react-icons/lu";

const FoodDrinksPage = () => {

  const navigate = useNavigate();

  const [data, setData] = useState([
    { id: 1, name: "Popcorn(Large)", price: "$25", items: 0 },
    { id: 2, name: "Popcorn(Medium)", price: "$15", items: 0 },
    { id: 3, name: "Coke(Large)", price: "$12", items: 0 },
    { id: 4, name: "Nachos", price: "$18", items: 0 },
    { id: 5, name: "Combo(Popcorn + Coke)", price: "$32", items: 0 },
  ]);
  
  return (
    <>
      <MovieBooking />
      <div className="w-full bg-gray-100">
        <div className="flex justify-center items-center">
          <div className="w-full md:mx-6 mx-2 my-8 rounded-xl shadow-xl bg-white">
            <div className="flex justify-start">
              <LuPopcorn className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
              <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
                Food & Beverages
              </h2>
            </div>
            <div>
              {data.map((item) => (
                <FoodBeverages
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  items={item.items}
                />
              ))}
            </div>
            <div className="md:mx-4 mx-2">
              <button className="border border-gray-200 w-full rounded-xl h-6 mb-4 font-normal text-sm">
                Skip & Continue
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center mt-4">
          <div className="w-full md:mx-6 mx-2 mb-8 rounded-xl shadow-xl bg-white">
            <div className="flex justify-start">
              <LuTicket className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
              <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
                Booking Summary
              </h2>
            </div>
            <div className="flex flex-col mb-10 pl-20">
              <h2 className="font-bold text-lg">The Quantum Paradox</h2>
              <h3 className="font-medium text-sm text-gray-600">
                Sci-Fi, Thriller
              </h3>
            </div>
            <hr className="text-gray-400 mx-4 my-4" />
            <div className="felx flex-col">
              <div className="flex justify-start gap-2">
                <CiLocationOn className="ml-4 my-auto" />
                <h2 className="font-semibold text-sm">PVR Cinemas Downown</h2>
              </div>
              <div className="flex justify-start gap-2">
                <SlCalender className="ml-4 my-auto text-sm" />
                <h2 className="font-semibold text-sm">Tomorrow, Nov</h2>
              </div>
              <div className="flex justify-start gap-2">
                <LuClock4 className="ml-4 my-auto text-sm" />
                <h2 className="font-semibold text-sm">10:00 AM</h2>
              </div>
            </div>

            <hr className="text-gray-400 mx-4 my-4" />
            <div className="felx flex-col ml-4">
              <h2 className="font-semibold text-sm">Selected Seats</h2>
              <h2 className="font-semibold text-sm">(5)</h2>
              <h2 className="text-gray-600 text-sm font-normal">
                A10,A11,B11,A12,B12
              </h2>
              <h2 className="font-semibold text-sm">Tickets:</h2>
              <h2 className="font-semibold text-sm">$1000</h2>
            </div>

            <hr className="text-gray-400 mx-4 my-4" />
            <div className="felx flex-col ml-4">
              <h2 className="font-semibold text-lg">Food & Beverages</h2>
              <div className="my-2 mr-4">
                <div className="flex justify-between">
                  <h2 className="font-semibold text-sm">Popcorn (Large) x</h2>
                  <h2 className="font-semibold text-sm">$25</h2>
                </div>
                <div className="flex justify-between">
                  <h2 className="font-semibold text-sm">Popcorn (Medium) x</h2>
                  <h2 className="font-semibold text-sm">$15</h2>
                </div>
                <div className="flex justify-between">
                  <h2 className="font-semibold text-sm">Coke (Large) x</h2>
                  <h2 className="font-semibold text-sm">$12</h2>
                </div>
              </div>
              <h2 className="font-semibold text-sm">Food Total:</h2>
              <h2 className="font-semibold text-sm">$520</h2>
            </div>
            <hr className="text-gray-400 mx-4 my-4" />
            <div className="flex flex-col ml-4 mr-4">
              <div className="flex justify-between">
                <h3 className="text-sm font-semibold">Subtotal</h3>
                <h3 className="font-semibold text-sm">$152</h3>
              </div>
              <div className="flex justify-between">
                <h3 className="text-sm font-semibold">Convenience Fee</h3>
                <h3 className="text-sm font-semibold">$76</h3>
              </div>
            </div>
            <hr className="text-gray-400 mx-4 my-4" />
            <div className="flex justify-between mx-4">
              <h3 className="text-lg font-semibold">Total Amount</h3>
              <h3 className="text-lg font-semibold">$1596</h3>
            </div>
            <div className="mx-4">
              <button
                onClick={() => navigate("/payments")}
                className="flex justify-center w-full gap-3 bg-gray-800 rounded-xl text-white text-sm p-2 my-4 font-normal"
              >
                <div>Proceed to Payment</div>
                <IoIosArrowForward className="my-auto" />
              </button>
              <button
                onClick={() => navigate("/selectSeats")}
                className="flex justify-center w-full gap-3 border border-gray-300 rounded-xl text-sm p-2 my-4 font-normal"
              >
                <div>Back</div>
                <IoIosArrowBack className="my-auto" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FoodDrinksPage;
