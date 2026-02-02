
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { LuPopcorn } from "react-icons/lu";
import { LuCoffee } from "react-icons/lu";
import { FaRegStar } from "react-icons/fa6";

const FoodDrinksPage = ({ updateBooking }) => {

  const navigate = useNavigate();

  const menuItems = [
    { id: 1, name: "Popcorn(Large)", icon: LuPopcorn, price: 25, items: 0 },
    { id: 2, name: "Popcorn(Medium)", icon: LuPopcorn, price: 15, items: 0 },
    { id: 3, name: "Coke(Large)", icon: LuCoffee, price: 25, items: 0 },
    { id: 4, name: "Nachos", icon: LuPopcorn, price: 18, items: 0 },
    {
      id: 5,
      name: "Combo(Popcorn + Coke)",
      icon: LuPopcorn,
      price: 32,
      items: 0,
    },
  ]


  const [add, setAdd] = useState({})


  const [total, setTotal] = useState(0)

  const calculateTotal = () => {
    return Object.values(add).reduce(
      (sum, item) => sum + item.price * item.qty, 0
    )
  }

  useEffect(() => {
    const newTotal = calculateTotal()
    setTotal(newTotal)
    updateBooking(prev => ({
      ...prev,
      total,
    }));
  }, [add, total])

  const addItem = (item) => {
    setAdd((prev) => ({
      ...prev,
      [item.id]: { ...item, qty: 1 },

    }))
  }

  const increaseQty = (id) => {
    setAdd((prev) => ({
      ...prev,
      [id]: { ...prev[id], qty: prev[id].qty + 1 }
    }))
  }

  const decreaseQty = (id) => {
    setAdd((prev) => {
      if (prev[id].qty === 1) {
        const updated = { ...prev }
        delete updated[id]
        return updated
      }
      return {
        ...prev,
        [id]: { ...prev[id], qty: prev[id].qty - 1 }
      }
    })
  }


  return (
    <>


      <div className="w-full bg-gray-50 py-6">
        <div className="bg-white rounded-xl shadow-xl mx-2 md:mx-18">
          <div className="flex justify-start">
            <LuPopcorn className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
            <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
              Food & Beverages
            </h2>
          </div>
          <div>
            <div className="flex flex-col justify-center items-center md:mx-4 mx-2">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
                  <div className="flex justify-start">
                    <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
                      <item.icon className="h-5 w-6 mx-2 my-2 text-orange-600" />
                    </div>
                    <div className="md:px-2 py-2">
                      <h2 className="font-bold text-xs md:text-sm">{item.name}</h2>
                      <h2 className="font-bold text-xs md:text-sm">{item.price}</h2>
                      <h2 className="font-bold text-xs md:text-sm">{item.items}</h2>
                    </div>
                  </div>
                  <div className="my-auto mx-2">
                    {!add[item.id] ? (
                      <button
                        onClick={() => addItem(item)}
                        className="font-medium cursor-pointer bg-gray-800 hover:bg-black rounded-2xl text-white text-xs md:text-sm px-2 md:px-4 py-1"
                      >
                        Add
                      </button>
                    ) : (
                      <div className="flex justify-between my-auto mx-2 h-6 bg-gray-200 rounded-lg">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="text-sm font-medium md:px-4 px-2"
                        >
                          -
                        </button>
                        <span className="md:text-sm text-xs font-medium my-auto">
                          {add[item.id].qty}
                        </span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="text-sm font-medium md:px-4 px-2"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:mx-4 mx-2 ">
            <button
              onClick={() => navigate("/moviepayment")}
              className="border border-gray-200 cursor-pointer  hover:bg-gray-100 w-full rounded-xl p-2 mb-4 font-medium text-sm"
            >
              Skip & Continue
            </button>
          </div>
        </div>

        {/* <div className="flex justify-center items-center mt-4">
          <div className="w-full md:mx-18 mx-2 mb-8 rounded-xl shadow-xl bg-white">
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

              <div className="bg-orange-200 flex justify-start gap-1 text-orange-800 px-1 w-max mt-1 rounded-sm">
                <FaRegStar className="my-auto" />
                <h2 className="text-sm font-medium">4.5</h2>
              </div>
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
              {Object.keys(add).length === 0 ? (
                  <p>No food items added</p>
              ) : (
                   <div className="my-2 mr-4">
                    {Object.values(add).map((item) => (
                      <div
                      key={item.id}
                      className="flex justify-between">
                  <h2 className="font-semibold text-sm">{item.name} ({item.qty})</h2>
                  <h2 className="font-semibold text-sm">$ {item.price * item.qty}</h2>
                </div>
                    ))}
                 <h2 className="font-semibold text-sm">Food Total:</h2>
              <h2 className="font-semibold text-sm">$ {total.toFixed(2)}</h2>
              </div>
              )}
             
             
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
                onClick={() => navigate("/moviepayment")}
                className="flex justify-center font-medium cursor-pointer w-full gap-3 bg-gray-800 hover:bg-black rounded-xl text-white text-sm p-2 my-4"
              >
                <div>Proceed to Payment</div>
                <IoIosArrowForward className="my-auto" />
              </button>
              <button
                onClick={() => navigate(`/movie${id}`)}
                className="flex justify-center hover:bg-gray-100 cursor-pointer w-full gap-3 border border-gray-300 rounded-xl text-sm p-2 my-4 font-medium"
              >
                <div>Back</div>
                <IoIosArrowBack className="my-auto" />
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </>
  );
};

export default FoodDrinksPage;
