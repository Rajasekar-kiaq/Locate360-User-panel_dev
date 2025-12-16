import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MovieBooking from "./components/MovieBooking";
import { LuPopcorn } from "react-icons/lu";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { LuCoffee } from "react-icons/lu";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";

const FoodDrinksPage = () => {
  const navigate = useNavigate();

  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);
  const [countC, setCountC] = useState(0);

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
            <div className="flex flex-col justify-center items-center md:mx-4 mx-2">
              <div className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
                <div className="flex justify-start">
                  <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
                    <LuPopcorn className="h-5 w-6 mx-2 my-2 text-orange-600" />
                  </div>
                  <div className="px-2 py-2">
                    <h2 className="font-bold text-xs md:text-sm">
                      Popcorn(Large)
                    </h2>
                    <h2 className="font-bold text-xs md:text-sm">$25</h2>
                    <h2 className="font-bold text-xs md:text-sm">0</h2>
                  </div>
                </div>
                <div className="flex justify-between my-auto mx-4 h-6 bg-gray-200 rounded-lg">
                  <button
                    onClick={() =>
                      setCountA((prevCount) => Math.max(0, prevCount - 1))
                    }
                    className="text-sm font-medium px-4"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium my-auto">{countA}</span>
                  <button
                    onClick={() =>
                      setCountA((prevCount) => Math.max(0, prevCount + 1))
                    }
                    className="text-sm font-medium px-4"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
                <div className="flex justify-start">
                  <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
                    <LuPopcorn className="h-5 w-6 mx-2 my-2 text-orange-600" />
                  </div>
                  <div className="px-1 md:px-2 py-2">
                    <h2 className="font-bold text-xs md:text-sm">
                      Popcorn(Medium)
                    </h2>
                    <h2 className="font-bold text-xs md:text-sm">$15</h2>
                    <h2 className="font-bold text-xs md:text-sm">0</h2>
                  </div>
                </div>
                <div className="flex justify-between my-auto mx-4 h-6 bg-gray-200 rounded-lg">
                  <button
                    onClick={() =>
                      setCountB((prevCount) => Math.max(0, prevCount - 1))
                    }
                    className="text-sm font-medium px-4"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium my-auto">{countB}</span>
                  <button
                    onClick={() =>
                      setCountB((prevCount) => Math.max(0, prevCount + 1))
                    }
                    className="text-sm font-medium px-4"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
                <div className="flex justify-start">
                  <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
                    <LuCoffee className="h-5 w-6 mx-2 my-2 text-orange-600" />
                  </div>
                  <div className="px-2 py-2">
                    <h2 className="font-bold text-xs md:text-sm">
                      Coke(Large)
                    </h2>
                    <h2 className="font-bold text-xs md:text-sm">$12</h2>
                    <h2 className="font-bold text-xs md:text-sm">0</h2>
                  </div>
                </div>
                <div className="flex justify-between my-auto mx-4 h-6 bg-gray-200 rounded-lg">
                  <button
                    onClick={() =>
                      setCountC((prevCount) => Math.max(0, prevCount - 1))
                    }
                    className="text-sm font-medium px-4"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium my-auto">{countC}</span>
                  <button
                    onClick={() =>
                      setCountC((prevCount) => Math.max(0, prevCount + 1))
                    }
                    className="text-sm font-medium px-4"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
                <div className="flex justify-start">
                  <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
                    <LuPopcorn className="h-5 w-6 mx-2 my-2 text-orange-600" />
                  </div>
                  <div className="px-2 py-2">
                    <h2 className="font-bold text-xs md:text-sm">Nachos</h2>
                    <h2 className="font-bold text-xs md:text-sm">$18</h2>
                    <h2 className="font-bold text-xs md:text-sm">0</h2>
                  </div>
                </div>
                <button className="my-auto font-medium text-sm text-white px-2 mx-4 h-6 bg-gray-900 rounded-xl">
                  Add
                </button>
              </div>
              <div className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
                <div className="flex justify-start">
                  <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
                    <LuPopcorn className="h-5 w-6 mx-2 my-2 text-orange-600" />
                  </div>
                  <div className="px-auto py-2">
                    <h2 className="font-bold text-xs md:text-sm ">
                      Combo(Popcorn + Coke)
                    </h2>
                    <h2 className="font-bold text-xs md:text-sm">$32</h2>
                    <h2 className="font-bold text-xs md:text-sm">0</h2>
                  </div>
                </div>
                <button className="my-auto font-medium text-sm text-white px-2 mx-4 h-6 bg-gray-900 rounded-xl">
                  Add
                </button>
              </div>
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
