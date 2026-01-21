import React, { useState } from "react";
import bg from "@/assets/FlightBooking/flight-bg.jpg";
import { useNavigate } from "react-router-dom";

const FlightTicketInfo = () => {
  const [count, setCount] = useState(1);
  const [childCount, setChildCount] = useState(0);
  const [infants, setInfants] = useState(0);

  const [departure, setDeparture]=useState("");
  const [arrival, setArrival]=useState("");

  const navigate = useNavigate();

  const handleSearch=()=>{
    navigate("flightavailable",{
    state:{
          departure,
          arrival,
    },
    })
  }
  
  return (
    <>
      <div className="bg-white">
        {/* nav */}
        <div className="mx-10 flex gap-5">
          <button className="bg-black text-white p-2" onClick={()=>navigate()}>
            <i class="ri-flight-takeoff-fill"></i> Flight
          </button>
          <button className="p-2" onClick={()=>navigate()}>
            <i class="ri-hotel-line"></i> Hotel
          </button>
          <button className="p-2" onClick={()=>navigate()}>
            <i class="ri-bus-line"></i> Bus
          </button>
        </div>

        {/* bg image */}
        <div
          className="lg:h-110 md:h-160 mx-5 bg-center relative"
          style={{ backgroundImage: `url(${bg})` }}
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
                <div className="lg:flex md:grid justify-between gap-5 mt-5">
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
                        placeholder=" Type Departure City" onChange={(e)=>setDeparture(e.target.value)}
                        required
                        className="border-none  text-sm outline-0 w-full"
                      />
                    </div>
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
                        onChange={(e)=>setArrival(e.target.value)}
                        required
                        className="border-none  text-sm outline-0 "
                      />
                    </div>
                  </div>
                </div>

                  {/* 4 input */}
                <div className=" lg:flex mt-4 w-full items-center justify-between gap-5 md:grid grid-cols-2">
                  <div className="grid w-full">
                    <span className="text-white">* Departure</span>
                    <input
                      type="date"
                      required
                      className="bg-white rounded-md my-2 h-10"
                    />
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
                      <span className="items-center flex">{childCount}</span>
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
                    onClick={handleSearch}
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
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio nihil
            sint optio alias assumenda enim culpa natus officia! reprehenderit
            nisi quia id beatae dolore repellat minima aspernatur velit
            excepturi. Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Inventore neque officiis, nam, sapiente reiciendis repudiandae
            repellendus nisi hic ipsam doloribus ex dolorum temporibus qui.
            Adipisci alias praesentium soluta omnis vel.
          </p>
        </div>
      </div>
    </>
  );
};

export default FlightTicketInfo;
