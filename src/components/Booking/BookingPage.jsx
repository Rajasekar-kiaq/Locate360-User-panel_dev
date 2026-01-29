import React, { useState } from "react";
import flightbg from "@assets/Booking/flight-bg.jpg";
import hotelbg from "@assets/Booking/hotel-bg.jpg";
import busbg from "@assets/Booking/bus-bg.jpg";
import { useNavigate } from "react-router-dom";

const BookingPage = () => {
  const [activeTab, setActiveTab] = useState("flight");

  // flight states
  const [count, setCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [infants, setInfants] = useState(0);

  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");

  const [err, setErr] = useState({});
  const [date, setDate] = useState("");

  //   hotel states
  const [destination, setDestination] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [night, setNight] = useState(1);
  const [room, setRoom] = useState(1);
  const [adult, setAdult] = useState(1);
  const [child, setChild] = useState(0);

  // but states
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [busDate, setBusDate] = useState("");
  const [busCount, setBusCount] = useState(1);

  // flight handle search err
  const handleFlightSearch = () => {
    let newErr = {};
    if (!departure.trim()) {
      newErr.departure = "pls enter departure city";
    }
    if (!arrival.trim()) {
      newErr.arrival = "pls enter arrival city";
    }
    if (!date.trim()) {
      newErr.date = "pls select the jurney date";
    }
    if (Object.keys(newErr).length > 0) {
      setErr(newErr);
      return;
    }
    navigate("AvailableBooking", {
      state: {
        type: "flight",
        departure,
        arrival,
      },
    });
  };

  //   handle hotel search err

  const handleHotelSearch = () => {
    let newErr = {};

    if (!checkin) {
      newErr.checkin = "Select Date";
    }
    if (!checkout) {
      newErr.checkout = "Select Date";
    }
    if (Object.keys(newErr).length > 0) {
      setErr(newErr);
      return;
    }
    navigate("AvailableBooking", {
      state: {
        type: "hotel",
        destination,
        checkin,
        checkout,
        night,
        room,
        adult,
        child,
      },
    });
  };

  // handle bus search err

  const handleBusSearch = () => {
    let newErr = {};
    if (!from.trim()) {
      newErr.from = "pls enter From city";
    }
    if (!to.trim()) {
      newErr.to = "pls enter arrival city";
    }
    if (!busDate.trim()) {
      newErr.busDate = "pls select the jurney date";
    }
    if (Object.keys(newErr).length > 0) {
      setErr(newErr);
      return;
    }
    navigate("AvailableBooking", {
      state: {
        type: "bus",
        from,
        to,
      },
    });
  };

  const navigate = useNavigate();
  return (
    <>
      <div className="bg-white min-h-screen">
        {/* nav buttons */}
        <div className="mx-10 flex gap-5 mt-5">
          <button
            onClick={() => setActiveTab("flight")}
            className={`p-2 px-5 rounded-md ${activeTab === "flight" ? "bg-black text-white" : "hover:bg-gray-200"}`}
          >
            <i class="ri-flight-takeoff-fill"></i> Flight
          </button>
          <button
            onClick={() => setActiveTab("hotel")}
            className={`p-2 px-5 rounded-md ${activeTab === "hotel" ? "bg-black text-white" : "hover:bg-gray-200"}`}
          >
            <i class="ri-hotel-line"></i> Hotel
          </button>
          <button
            onClick={() => setActiveTab("bus")}
            className={`p-2 px-5 rounded-md ${activeTab === "bus" ? "bg-black text-white" : "hover:bg-gray-200"}`}
          >
            <i class="ri-bus-line"></i> Bus
          </button>
        </div>

        {/* flight dev ui */}
        {activeTab === "flight" && (
          <>
            <div
              className="lg:h-110 md:h-160 mx-5 bg-center relative"
              style={{ backgroundImage: `url(${flightbg})` }}
            >
              <div className="absolute top-15 w-full">
                <div className="bg-blue-950 rounded-xl ms-10 me-10 p-5 border border-gray-300">
                  <div className="flex text-white gap-5 items-center">
                    <h1>One Way</h1>
                    <p>Return Journy </p>
                    <span className="text-sm text-gray-400">
                      * denotes mandatory fields
                    </span>
                  </div>

                  {/* inputs   */}

                  <div className="w-full">
                    <div className="lg:flex justify-between gap-5 mt-5">
                      <div className="grid w-full">
                        <span className="text-white ">
                          * Leaving From - Type Departure City
                        </span>

                        <div className="bg-white rounded-md h-10 mt-2 flex items-center md:max-w-full">
                          <div className="text-gray-500 ms-2">
                            <i class="ri-map-pin-line"></i>
                          </div>

                          <input
                            type="text"
                            name="from"
                            value={departure}
                            placeholder=" Type Departure City"
                            onChange={(e) => setDeparture(e.target.value)}
                            className="border-none  text-sm outline-0 w-full"
                          />
                        </div>
                        {err.departure && (
                          <p className="text-red-500 text-sm mt-1">
                            {err.departure}
                          </p>
                        )}
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">
                          * Going To - Type Destination City
                        </span>
                        <div className="bg-white rounded-md h-10 mt-2 flex items-center">
                          <div className="text-gray-500 ms-2">
                            <i class="ri-map-pin-line"></i>
                          </div>

                          <input
                            type="text"
                            name="to"
                            value={arrival}
                            placeholder=" Type Destination City"
                            onChange={(e) => setArrival(e.target.value)}
                            className="border-none  text-sm outline-0 "
                          />
                        </div>
                        {err.arrival && (
                          <p className="text-red-500 text-sm mt-1">
                            {err.arrival}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 4 input */}
                    <div className=" lg:flex mt-4 w-full items-center justify-between gap-5 md:grid grid-cols-2">
                      <div className="grid w-full">
                        <span className="text-white">* Departure</span>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => {
                            setDate(e.target.value);
                          }}
                          className="bg-white rounded-md my-2 h-10"
                        />
                        {err.date && (
                          <p className="text-red-500 text-sm mt-1">
                            {err.date}
                          </p>
                        )}
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">* Adult 12*</span>
                        <div className="bg-white h-10 rounded-md flex  justify-between px-2 required:">
                          <button
                            className="items-start"
                            onClick={() => setCount(count - 1)}
                          >
                            -
                          </button>
                          <span className="items-center flex">{count}</span>
                          <button
                            className="items-end"
                            onClick={() => setCount(count + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">Children 2-12*</span>
                        <div className="bg-white h-10 rounded-md flex justify-between px-2">
                          <button
                            className="items-start"
                            onClick={() => setChildCount(childCount - 1)}
                          >
                            -
                          </button>
                          <span className="items-center flex">
                            {childCount}
                          </span>
                          <button
                            className="items-end"
                            onClick={() => setChildCount(childCount + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">Infants 0-2*</span>
                        <div className="bg-white h-10 rounded-md flex justify-between px-2">
                          <button
                            className="items-start"
                            onClick={() => setInfants(infants - 1)}
                          >
                            -
                          </button>
                          <span className="items-center flex">{infants}</span>
                          <button
                            className="items-end"
                            onClick={() => setInfants(infants + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <span className="text-gray-400 text-sm">
                    Deaclaimer: Booking can be made for the upto 9 travellers
                    (Adults + Children)
                  </span>

                  <div className="w-full justify-between flex mt-5">
                    <div className="items-start">
                      <button
                        className="text-blue-600 text-sm font-semibold"
                        onClick={() => navigate()}
                      >
                        + Class of travel
                      </button>
                    </div>

                    <div className="items-end">
                      <button
                        className="bg-blue-600 px-10   py-2 rounded-md text-white text-sm"
                        onClick={handleFlightSearch}
                      >
                        SEARCH
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="m-10">
              <h1 className="font-bold text-2xl text-center">
                Book Flight Tickets Online with LocalFind
              </h1>
              <p className="text-sm text-gray-500 mt-5 mx-10">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio
                nihil sint optio alias assumenda enim culpa natus officia!
                reprehenderit nisi quia id beatae dolore repellat minima
                aspernatur velit excepturi. Lorem ipsum dolor sit amet
                consectetur, adipisicing elit. Inventore neque officiis, nam,
                sapiente reiciendis repudiandae repellendus nisi hic ipsam
                doloribus ex dolorum temporibus qui. Adipisci alias praesentium
                soluta omnis vel.
              </p>
            </div>
          </>
        )}

        {/* hotel dev ui */}
        {activeTab === "hotel" && (
          <>
            <div
              className="lg:h-130 md:h-160 mx-5 bg-center relative"
              style={{ backgroundImage: `url(${hotelbg})` }}
            >
              <div className="absolute top-15 w-full">
                <div className="bg-blue-950 rounded-xl ms-10 me-10 p-5 border border-gray-300">
                  {/* inputs   */}

                  <div className="w-full">
                    <div className="justify-between gap-5 mt-2">
                      <div className="grid w-full">
                        <span className="text-white ">Destination</span>

                        <div className="bg-white rounded-md h-10 mt-2 flex items-center md:max-w-full">
                          <div className="text-gray-500 ms-2">
                            <i class="ri-map-pin-line"></i>
                          </div>

                          <input
                            type="text"
                            name="from"
                            value={destination}
                            placeholder=" Search Destination"
                            onChange={(e) => setDestination(e.target.value)}
                            className="border-none  text-sm outline-0 w-full"
                          />
                        </div>
                      </div>
                      <div className="text-blue-500 font-semibold mt-2">
                        <a href="">Click here for International Hotels</a>
                      </div>
                    </div>

                    {/* 4 input */}
                    <div className=" lg:flex mt-4 w-full items-center justify-between gap-5 md:grid grid-cols-2">
                      <div className="grid w-full">
                        <span className="text-white">Check-In</span>
                        <input
                          type="date"
                          onChange={(e) => {
                            setCheckin(e.target.value);
                          }}
                          className="bg-white rounded-md my-2 h-10"
                        />
                        {err.checkin && (
                          <p className="text-red-500 text-sm mt-1">
                            {err.checkin}
                          </p>
                        )}
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">Check-Out</span>
                        <input
                          type="date"
                          onChange={(e) => {
                            setCheckout(e.target.value);
                          }}
                          className="bg-white rounded-md my-2 h-10"
                        />
                        {err.checkout && (
                          <p className="text-red-500 text-sm mt-1">
                            {err.checkout}
                          </p>
                        )}
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">No Of Nights</span>
                        <div className="bg-white h-10 rounded-md flex justify-between px-2">
                          <button
                            className="items-start"
                            onClick={() => setNight(night - 1)}
                          >
                            -
                          </button>
                          <span className="items-center flex">{night}</span>
                          <button
                            className="items-end"
                            onClick={() => setNight(night + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">No Of Rooms</span>
                        <div className="bg-white h-10 rounded-md flex justify-between px-2">
                          <button
                            className="items-start"
                            onClick={() => setRoom(room - 1)}
                          >
                            -
                          </button>
                          <span className="items-center flex">{room}</span>
                          <button
                            className="items-end"
                            onClick={() => setRoom(room + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="w-full flex gap-5 mt-5">
                      <div className="grid w-full bg-gray-600 rounded-xl">
                        <div className="p-2">
                          <span className="text-white">
                            Room 1 - Adult 12 *
                          </span>
                          <div className="bg-white h-10 rounded-md flex  justify-between px-2 required:">
                            <button
                              className="items-start"
                              onClick={() => setAdult(adult - 1)}
                            >
                              -
                            </button>
                            <span className="items-center flex">{adult}</span>
                            <button
                              className="items-end"
                              onClick={() => setAdult(adult + 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="grid w-full bg-gray-600 rounded-xl">
                        <div className="p-2">
                          <span className="text-white">Children 0-12</span>
                          <div className="bg-white h-10 rounded-md flex  justify-between px-2 required:">
                            <button
                              className="items-start"
                              onClick={() => setChild(child - 1)}
                            >
                              -
                            </button>
                            <span className="items-center flex">{child}</span>
                            <button
                              className="items-end"
                              onClick={() => setChild(child + 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="w-full mt-5">
                    <div className="text-center">
                      <button
                        className="bg-blue-600 px-10   py-2 rounded-md text-white text-sm"
                        onClick={handleHotelSearch}
                      >
                        SEARCH
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="m-10">
              <h1 className="font-bold text-3xl text-center">
                Book Hotels Online
              </h1>
              <p className="text-sm text-gray-500 mt-5 mx-10">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio
                nihil sint optio alias assumenda enim culpa natus officia!
                reprehenderit nisi quia id beatae dolore repellat minima
                aspernatur velit excepturi. Lorem ipsum dolor sit amet
                consectetur, adipisicing elit. Inventore neque officiis, nam,
                sapiente reiciendis repudiandae repellendus nisi hic ipsam
                doloribus ex dolorum temporibus qui. Adipisci alias praesentium
                soluta omnis vel.
              </p>
            </div>
          </>
        )}

        {/* bus dev ui */}

        {activeTab === "bus" && (
          <>
            <div
              className="lg:h-100 md:h-160 mx-5 bg-center relative"
              style={{ backgroundImage: `url(${busbg})` }}
            >
              <div className="absolute top-15 w-full">
                <div className="bg-blue-950 rounded-xl ms-10 me-10 p-5 border border-gray-300">
                  {/* inputs   */}

                  <div className="w-full">
                    <div className="lg:flex justify-between gap-5 mt-5">
                      <div className="grid w-full">
                        <span className="text-white ">* From City</span>

                        <div className="bg-white rounded-md h-10 mt-2 flex items-center md:max-w-full">
                          <div className="text-gray-500 ms-2">
                            <i class="ri-map-pin-line"></i>
                          </div>

                          <input
                            type="text"
                            name="from"
                            value={from}
                            placeholder=" Type Departure City"
                            onChange={(e) => setFrom(e.target.value)}
                            className="border-none  text-sm outline-0 w-full"
                          />
                        </div>
                        {err.from && (
                          <p className="text-red-500 text-sm mt-1">
                            {err.from}
                          </p>
                        )}
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">* To City</span>
                        <div className="bg-white rounded-md h-10 mt-2 flex items-center">
                          <div className="text-gray-500 ms-2">
                            <i class="ri-map-pin-line"></i>
                          </div>

                          <input
                            type="text"
                            name="to"
                            value={to}
                            placeholder=" Type Destination City"
                            onChange={(e) => setTo(e.target.value)}
                            className="border-none  text-sm outline-0 "
                          />
                        </div>
                        {err.to && (
                          <p className="text-red-500 text-sm mt-1">{err.to}</p>
                        )}
                      </div>
                    </div>

                    {/* 2 input */}
                    <div className=" lg:flex mt-4 w-full items-center justify-between gap-5 md:grid grid-cols-2">
                      <div className="grid w-full">
                        <span className="text-white">* Travel Date</span>
                        <input
                          type="date"
                          value={busDate}
                          onChange={(e) => {
                            setBusDate(e.target.value);
                          }}
                          className="bg-white rounded-md my-2 h-10"
                        />
                        {err.busDate && (
                          <p className="text-red-500 text-sm mt-1">
                            {err.busDate}
                          </p>
                        )}
                      </div>

                      <div className="grid w-full">
                        <span className="text-white">* Passengers*</span>
                        <div className="bg-white h-10 rounded-md flex  justify-between px-2 required:">
                          <button
                            className="items-start"
                            onClick={() => setBusCount(count - 1)}
                          >
                            -
                          </button>
                          <span className="items-center flex">{busCount}</span>
                          <button
                            className="items-end"
                            onClick={() => setBusCount(count + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full">
                    <div className="items-center text-center">
                      <button
                        className="bg-blue-600 px-10 mt-2 py-2 rounded-md text-white text-sm"
                        onClick={handleBusSearch}
                      >
                        SEARCH
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="m-10">
              <h1 className="font-bold text-2xl text-center">
                Book Bus Tickets Online
              </h1>
              <p className="text-sm text-gray-500 mt-5 mx-10">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio
                nihil sint optio alias assumenda enim culpa natus officia!
                reprehenderit nisi quia id beatae dolore repellat minima
                aspernatur velit excepturi. Lorem ipsum dolor sit amet
                consectetur.
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default BookingPage;
