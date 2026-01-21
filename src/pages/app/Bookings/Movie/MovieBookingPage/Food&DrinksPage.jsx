import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
<<<<<<< HEAD
import MovieBooking from "@/components/MovieBookingPage/MovieBooking";
=======
>>>>>>> 20b88eb8973951fc19d2fbaaf9275fe683ef6e46
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { LuPopcorn } from "react-icons/lu";
import { MdArrowBackIosNew } from "react-icons/md";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { TbMovie } from "react-icons/tb";
import FoodBeverages from "@/components/MovieBookingPage/FoodBeverages";
<<<<<<< HEAD
import { LuCoffee } from "react-icons/lu";
=======
import MovieBooking from "@/components/MovieBookingPage/MovieBooking";
// import { LuCoffee } from "react-icons/lu";
>>>>>>> 20b88eb8973951fc19d2fbaaf9275fe683ef6e46

const FoodDrinksPage = () => {
  const navigate = useNavigate();

   const [data, setData] = useState([
    { id: 1, name: "Popcorn(Large)", icon: LuPopcorn, price: "$25", items: 0 },
    { id: 2, name: "Popcorn(Medium)", icon: LuPopcorn, price: "$15", items: 0 },
    { id: 3, name: "Coke(Large)", icon: LuCoffee, price: "$12", items: 0 },
    { id: 4, name: "Nachos", icon: LuPopcorn, price: "$18", items: 0 },
    {
      id: 5,
      name: "Combo(Popcorn + Coke)",
      icon: LuPopcorn,
      price: "$32",
      items: 0,
    },
  ]);

  const [book, setBook] = useState([
    {
      id: 1,
      count: 1,
      name: "Select Show",
      icon: IoIosArrowForward,
    },
    {
      id: 2,
      count: 2,
      name: "Select Seats",
      icon: IoIosArrowForward,
    },
    {
      id: 3,
      count: 3,
      name: "Food & Drinks",
      icon: IoIosArrowForward,
    },
    {
      id: 4,
      count: 4,
      name: "Payments",
      icon: IoIosArrowForward,
    },
  ]);
  

  return (
    <>
      <div className="md:flex justify-between md:px-5 px-2 py-4 bg-white">
        <div className="flex justify-start md:gap-5 gap-3">
          <button className="flex md:gap-2 gap-1 cursor-pointer">
            <MdArrowBackIosNew className="my-auto text-sm" />
            <h3 className="font-medium my-auto text-sm">Back</h3>
          </button>
          <button className="flex md:gap-2 gap-1  cursor-pointer">
            <div className="bg-gray-500 rounded-2xl p-2">
              <PiBuildingOfficeBold className="my-auto text-white text-xl " />
            </div>
            <h2 className="font-bold text-lg my-auto">LocalFind</h2>
          </button>
        </div>
        <button className="flex justify-center gap-2 mt-3 md:mt-0 px-4 py-1  cursor-pointer bg-orange-400 rounded-md">
          <TbMovie className="my-auto text-white text-sm" />
          <h3 className="my-auto text-sm font-medium">The Quantum Paradox</h3>
        </button>
      </div>
      <div className="bg-white">
        <div className="w-full">
          <MovieBooking />
        </div>
        <div className="flex flex-col md:flex-row mx-4 md:justify-center my-4 gap-5">
          {book.map((item) => {
            const Icon = item.icon;
            return (
              <button className="flex gap-2 ">
                <h3 className="bg-gray-800 rounded-2xl text-white text-xs my-auto px-3 py-2">
                  {item.count}
                </h3>
                <div
                  onClick={() => navigate("/fooddrinks")} //Navigate to Food & Drinks Page
                  className="font-semibold text-sm my-auto  cursor-pointer"
                >
                  {item.name}
                </div>
                <Icon className="my-auto" />
              </button>
            );
          })}
        </div>
        <hr className="text-gray-200" />
      </div>

      <div className="w-full bg-gray-50 py-6">
        <div className="bg-white rounded-xl shadow-xl mx-1 md:mx-16">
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
                  icon={item.icon}
                />
              ))}
            </div>
          <div className="md:mx-4 mx-2">
            <button
              onClick={() => navigate("/payments")}
              className="border border-gray-200 cursor-pointer hover:bg-gray-100 w-full rounded-xl h-6 mb-4 font-medium text-sm"
            >
              Skip & Continue
            </button>
          </div>
        </div>

        <div className="flex justify-center items-center mt-4">
          <div className="w-full md:mx-16 mx-1 mb-8 rounded-xl shadow-xl bg-white">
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
                      <h2 className="font-semibold text-sm">
                        Popcorn (Large) x
                      </h2>
                      <h2 className="font-semibold text-sm">$25</h2>
                    </div>
                    <div className="flex justify-between">
                      <h2 className="font-semibold text-sm">
                        Popcorn (Medium) x
                      </h2>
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
                className="flex justify-center font-medium cursor-pointer w-full gap-3 bg-gray-800 hover:bg-black rounded-xl text-white text-sm p-2 my-4"
              >
                <div>Proceed to Payment</div>
                <IoIosArrowForward className="my-auto" />
              </button>
              <button
                onClick={() => navigate("/selectseats")}
                className="flex justify-center hover:bg-gray-100 cursor-pointer w-full gap-3 border border-gray-300 rounded-xl text-sm p-2 my-4 font-medium"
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
