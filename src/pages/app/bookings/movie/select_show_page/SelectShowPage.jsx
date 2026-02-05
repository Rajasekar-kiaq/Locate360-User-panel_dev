import React, { useEffect, useState } from "react";
// import { TfiTicket } from "react-icons/tfi";
import { FaLessThan } from "react-icons/fa6";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { PiGreaterThan } from "react-icons/pi";
import SelectTheater from "@/components/select_show_page/SelectTheater";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import SelectedSeatsComp from "../SelectSeatPage";
import FoodDrinksPage from "../movie_booking_page/Food&DrinksPage";
import MoviePaymentMethod from "../movie_booking_page/MoviePaymentMethod";
import { IoIosArrowBack } from "react-icons/io";
import BookingSummary from "@/components/select_show_page/BookingSummary";

const SelectShowPage = () => {
  const { state } = useLocation();
  const [activeId, setactiveId] = useState(1);
  const navigate = useNavigate();

  // console.log(state.value);

  const [booking, setBooking] = useState({
    movie: state.value,
    theater: "",
    date: "",
    time: "",
    amount: 0,
    selectedSeats: [],
    total: 0,
    totalPrice : 0,
    totalSeatPrice: 0,
    ConvinenceFees: 0,
    add: {},
  });

  const selectpageindex = [
    {
      id: 1,
      name: "Select Show",
      comp: (
        <SelectTheater
          value={state}
          booking={booking}
          updateBooking={setBooking}
          onContinue={() => setactiveId(2)}
        />
      ),
    },
    {
      id: 2,
      name: "Select Seats",
      comp: (
        <SelectedSeatsComp
          booking={booking}
          updateBooking={setBooking}
          onBack={() => setactiveId(1)}
          onContinue={() => setactiveId(3)}
        />
      ),
    },
    {
      id: 3,
      name: "Food & Drinks",
      comp: (
        <FoodDrinksPage
          booking={booking}
          updateBooking={setBooking}
          onBack={() => setactiveId(2)}
          onContinue={() => setactiveId(4)}
        />
      ),
    },
    {
      id: 4,
      name: "Payment",
      comp: (
        <MoviePaymentMethod
          booking={booking}
          updateBooking={setBooking}
          onBack={() => setactiveId(3)}
        />
      ),
    },
  ];
  useEffect(() => {
    localStorage.setItem("booking", JSON.stringify(booking));
  }, [booking]);

  // console.log(localStorage.getItem("booking"));
  // console.log(activeId);

  const activestep = selectpageindex.find((item) => item.id === activeId);

  return (
    <div>
      {/* Navbar */}
      <div className=" flex flex-row justify-between px-14 mt-5">
        <div className="flex flex-row gap-2 items-center justify-between mb-2">
          <div className=" cursor-pointer rounded-lg p-1 text-lg hover : underline-offset-0 ">
            {" "}
            <FaLessThan className=" display : inline-block" />
            <div
              onClick={() => navigate("/")}
              className=" px-2 display : inline-block "
            >
              {" "}
              Back{" "}
            </div>
          </div>
          <div>
            <PiBuildingApartmentFill className="display : inline-block w-8 h-8 bg-gray-600 shadow p-2 text-white rounded-lg" />
            <div className=" display : inline-block px-2 py-1 font-bold text-lg  ">
              locate360
            </div>
          </div>
        </div>
        <div className=" bg-orange-500 px-1 rounded-xl  text-white">
          {/* <TfiTicket className="display : inline-block " /> */}
          <div className=" display: inline-block p-1 ">{state.value.name}</div>
        </div>
      </div>

      <div>
        {/* Home compo added */}

        <div className=" w-full ">
          {/* <Home />  */}

          <div className="px-15 w-full text-white bg-gradient-to-r from-violet-900 to-red-200 py-3 mt-2">
            <img
              src={state.value.image}
              alt=""
              className="rounded-2xl py-2 w-32 h-40"
            />
            <button className="bg-violet-300 rounded-md text-sm flex p-1">
              Now Booking
            </button>
            <p className="md:text-5xl font-bold text-3xl mt-2">
              {state.value.name}
            </p>
            <div className="flex gap-4 mt-3">
              <div>
                <button className="bg-violet-300 rounded-md text-sm p-1">
                  {state.value.genre}
                </button>
              </div>
              <div>2h 30min</div>
              <div>UA</div>
              <div>2025</div>
            </div>
            <div className="py-2">
              Experience the ultimate cinematic adventure with state-of-the-art
              sound
            </div>
          </div>
        </div>

        <div className=" flex flex-row justify-center gap-12 mt-6 mb-4">
          {selectpageindex.map((items) => (
            <div>
              <div className=" display : inline-block px-2  bg-gray-500 rounded-xl mr-2 text-white">
                {" "}
                {items.id}{" "}
              </div>
              <button
                onClick={() => setactiveId(items.id)}
                className=" display : inline-block mr-3 font:black hover:scale-105"
              >
                {" "}
                {items.name}
              </button>
              <PiGreaterThan className=" display : inline-block text-gray-500 " />
            </div>
          ))}
        </div>

        <div>
          {activestep && (
            <div>
              <div className=" ml-12 mr-12 mt-4">{activestep.comp}</div>

              <div>
                <BookingSummary booking={booking} step={activeId} />
              </div>

              {activeId <= 3 && (
                <div
                  onClick={() => setactiveId(activeId + 1)}
                  className="flex flex-row justify-center bg-green-500 rounded-xl  text-white py-2 m-4 shadow-xl p-8  ml-18 mr-18 cursor-pointer "
                >
                  <div>
                    {" "}
                    Continue{" "}
                    <PiGreaterThan className=" display : inline-block text-white ml-2 " />{" "}
                  </div>
                </div>
              )}

              {activeId >= 2 && (
                <div
                  onClick={() => setactiveId(activeId - 1)}
                  className="flex flex-row justify-center  rounded-xl py-2 m-4 border border-gray-400 p-8  ml-18 mr-18 cursor-pointer"
                >
                  <div>
                    {" "}
                    <IoIosArrowBack className=" display : inline-block mr-1 " />
                    Back{" "}
                  </div>
                </div>
              )}

              {activeId == 3 && (
                <div
                  onClick={() => setactiveId(activeId - 1)}
                  className="flex flex-row justify-center  rounded-xl py-2 m-4 border border-gray-400 cursor-pointer p-8  ml-18 mr-18 "
                >
                  <div>
                    {" "}
                    Skip & Continue{" "}
                    <PiGreaterThan className=" display : inline-block mr-1 " />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SelectShowPage;
