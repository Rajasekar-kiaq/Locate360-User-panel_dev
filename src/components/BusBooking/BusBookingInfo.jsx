import React, { useState } from "react";
import bg from "@/assets/BusBooking/bus-bg.jpg";
import { useNavigate } from "react-router-dom";

const BusBookingInfo = () => {
  
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [count, setCount] = useState(1);

  const [err, setErr] = useState({});

  const navigate = useNavigate();

  const handleSearch = () => {
    let newErr = {};
    if (!from.trim()) {
      newErr.from = "pls enter From city";
    }
    if (!to.trim()) {
      newErr.to = "pls enter arrival city";
    }
    if (!date.trim()) {
      newErr.date = "pls select the jurney date";
    }
    if (Object.keys(newErr).length > 0) {
      setErr(newErr);
      return;
    }
    navigate("BusAvailable", {
      state: {
        from,
        to,
      },
    });
  };

  return (
    <>
      <div className="bg-white">
        {/* nav */}
       <div className="mx-10 flex">
          <button className="p-2 hover:bg-gray-200 px-5 rounded-md" onClick={()=>navigate("/FlightTicketInfo")}>
            <i class="ri-flight-takeoff-fill"></i> Flight
          </button>
          <button className="p-2 hover:bg-gray-200 px-5 rounded-md" onClick={()=>navigate("/HotelInfo")}>
            <i class="ri-hotel-line"></i> Hotel
          </button>
          <button className="bg-black text-white p-2 px-5 rounded-md" onClick={()=>navigate("/BusBookingInfo")}>
            <i class="ri-bus-line"></i> Bus
          </button>
        </div>

        {/* bg image */}
        <div
          className="lg:h-100 md:h-160 mx-5 bg-center relative"
          style={{ backgroundImage: `url(${bg})` }}
        >
          <div className="absolute top-15 w-full">
            <div className="bg-blue-950 rounded-xl ms-10 me-10 p-5 border border-gray-300">
              {/* inputs   */}

              <div className="w-full">
                <div className="lg:flex md:grid justify-between gap-5 mt-5">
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
                    <input type="date" value={date} onChange={(e) => { 
                      setDate(e.target.value);
                    }} className="bg-white rounded-md my-2 h-10" />
                    {err.date && (
                      <p className="text-red-500 text-sm mt-1">{err.date}</p>
                    )}
                  </div>

                  <div className="grid w-full">
                    <span className="text-white">* Passengers*</span>
                    <div className="bg-white h-10 rounded-md flex  justify-between px-2 required:">
                      <button className="items-start" onClick={() => setCount(count - 1)}> - </button>
                      <span className="items-center flex">{count}</span>
                      <button className="items-end" onClick={() => setCount(count + 1)}>  + </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full">
                <div className="items-center text-center">
                  <button className="bg-blue-600 px-10 mt-2 py-2 rounded-md text-white text-sm" onClick={handleSearch}>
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
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio nihil
            sint optio alias assumenda enim culpa natus officia! reprehenderit
            nisi quia id beatae dolore repellat minima aspernatur velit
            excepturi. Lorem ipsum dolor sit amet consectetur.
          </p>
        </div>
      </div>
    </>
  );
};

export default BusBookingInfo;
