import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import flightbg from "@assets/Booking/flight-bg.jpg";
import hotelbg from "@assets/Booking/hotel-bg.jpg";
import busbg from "@assets/Booking/bus-bg.jpg";

const BookingPage = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("flight");

    // flight state
    const [departure, setDeparture] = useState("");
    const [arrival, setArrival] = useState("");
    const [flightDate, setFlightDate] = useState("");
    const [adult, setAdult] = useState(1); // also hotel adult
    const [child, setChild] = useState(0); //also hotel children
    const [infant, setInfant] = useState(0);

    // hotel state
    const [destination, setDestination] = useState("");
    const [checkin, setCheckin] = useState("");
    const [checkout, setCheckout] = useState("");
    const [rooms, setRooms] = useState(1);
    const [nights, setNights] = useState(1);

    //bus state
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [busDate, setBusDate] = useState("");
    const [passengers, setPassengers] = useState(1);

    const [err, setErr] = useState({});
    const handleFlightSearch = () => {
      let e = {};
      if (!departure) e.departure = "Enter departure city";
      if (!arrival) e.arrival = "Enter destination city";
      if (!flightDate) e.flightDate = "Select date";

      if (Object.keys(e).length) {
        setErr(e);
        return;
      }

      navigate("AvailableBooking", {
        state: { type: "flight", departure, arrival }
      });
    };

    const handleHotelSearch = () => {
      let e = {};
      if (!destination) e.destination = "Enter destination";
      if (!checkin) e.checkin = "Select check-in date";
      if (!checkout) e.checkout = "Select check-out date";

      if (Object.keys(e).length) {
        setErr(e);
        return;
      }

      navigate("AvailableBooking", {
        state: { type: "hotel", destination , checkin, checkout, nights, rooms, adult, child }
      });
    };

    const handleBusSearch = () => {
      let e = {};
      if (!from) e.from = "Enter from city";
      if (!to) e.to = "Enter to city";
      if (!busDate) e.busDate = "Select travel date";

      if (Object.keys(e).length) {
        setErr(e);
        return;
      }

      navigate("AvailableBooking", {
        state: { type: "bus", from, to }
      });
    };

    // counters and date
      const Counter = ({ label, value, setValue }) => (
        <div className="">
          <label>{label}</label>
          <div className="flex justify-between bg-white text-black h-10 rounded px-3">
            <button onClick={() => setValue(value - 1)}>-</button>
            <p className="mt-2">{value}</p>
            <button onClick={() => setValue(value + 1)}>+</button>
          </div>
        </div>
      );
      const DateBox = ({ label, value, setValue }) => (
        <div>
          <label>{label}</label>
          <input type="date" className="bg-white w-full h-10 rounded px-2 text-black" value={value} onChange={e => setValue(e.target.value)}/>
        </div>
      );
  return (
    <div className="bg-white min-h-screen">

      {/* button */}
      <div className="mx-10 flex gap-5 mt-5">
        {["flight", "hotel", "bus"].map(tab => (
          <button key={tab} onClick={() => {setActiveTab(tab);
              setErr({});
            }}
            className={`px-5 py-2 rounded-md cursor-pointer capitalize ${activeTab === tab ? "bg-black text-white" : "hover:bg-gray-200"}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* FLIGHT UI */}
      {activeTab === "flight" && (
        <div
          className="lg:h-115 md:h-160 mx-5 bg-center relative"
          style={{ backgroundImage: `url(${flightbg})` }}
        >
          <div className="absolute top-16 w-full px-10">
            <div className="bg-blue-950 p-6 rounded-xl text-white grid gap-4">
                <div className="flex text-white gap-5 items-center">
                    <h1 className="cursor-pointer">One Way</h1>
                    <p className="cursor-pointer">Return Journy </p>
                    <span className="text-sm text-gray-400">
                        * denotes mandatory fields
                    </span>
                </div>
              <div className="lg:flex justify-between md:grid-cols-2 gap-5">
                <div className="w-full">
                  <label>* Leaving From - Type Departure City</label>
                  <input className="w-full bg-white h-10 rounded px-2 mt-2 text-black"
                    value={departure} placeholder="Type Depature City"
                    onChange={e => setDeparture(e.target.value)}
                  />
                  {err.departure && <p className="text-red-400 text-sm">{err.departure}</p>}
                </div>

                <div className="w-full">
                  <label>* Going To - Type Destination City</label>
                  <input className="w-full bg-white h-10 rounded px-2 mt-2 text-black"
                    value={arrival} placeholder="Type Destination City"
                    onChange={e => setArrival(e.target.value)}
                  />
                  {err.arrival && <p className="text-red-400 text-sm">{err.arrival}</p>}
                </div>
              </div>

              <div className="lg:flex justify-between md:grid grid-cols-2 gap-5 mt-2">
                <div className="w-full"> <DateBox label="*Departure Date" value={flightDate} setValue={setFlightDate}/>
                    {err.flightDate && <p className="text-red-400 text-sm">{err.flightDate}</p>}
                </div>
                <div className="w-full"> <Counter label="*Adult" value={adult} setValue={setAdult} /> </div>
                <div className="w-full"> <Counter label="*Children" value={child} setValue={setChild} /> </div>
                <div className="w-full"> <Counter label="*Infants" value={infant} setValue={setInfant} /> </div>
              </div>
              <span className="text-gray-400 text-sm">
                  Deaclaimer: Booking can be made for the upto 9 travellers
                  (Adults + Children)
              </span>

              <div className="w-full justify-between flex mt-1">
                <div className="items-start">
                  <button className="text-blue-600 text-sm font-semibold cursor-pointer"onClick={() => navigate()}>+ Class of travel</button>
                </div>
                <div className="items-end">
                  <button className="bg-blue-600 px-10 cursor-pointer py-2 rounded-md text-white text-sm"onClick={handleFlightSearch}> SEARCH </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HOTEL UI */}
      {activeTab === "hotel" && (
        <div className="lg:h-120 md:h-140 mx-5 bg-center relative" style={{ backgroundImage: `url(${hotelbg})` }}>
          <div className="absolute top-16 w-full px-10">
            <div className="bg-blue-950 p-6 rounded-xl text-white grid gap-4">
              <div>
                <label>Destination</label>
                <input className="bg-white w-full h-10 rounded px-2 text-black" value={destination} onChange={e => setDestination(e.target.value)}/>
                {err.destination && <p className="text-red-400 text-sm">{err.destination}</p>}
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="grid"> <DateBox label="Check-In" value={checkin} setValue={setCheckin} />
                {err.checkin && <p className="text-red-400 text-sm">{err.checkin}</p>} </div>
                <div className="grid"> <DateBox label="Check-Out" value={checkout} setValue={setCheckout} />
                {err.checkout && <p className="text-red-400 text-sm">{err.checkout}</p>} </div>
                <Counter label="Nights" value={nights} setValue={setNights} />
                <Counter label="Rooms" value={rooms} setValue={setRooms} />
              </div>
              <div className="flex gap-5">
                <div className="w-full bg-gray-600 rounded-xl p-2"><Counter label="Rooms 1 - Adult 12*" value={adult} setValue={setAdult}/></div>
                <div className="w-full bg-gray-600 rounded-xl p-2"><Counter label="Children 0-12" value={child} setValue={setChild}/></div>
              </div>
              <button onClick={handleHotelSearch} className="bg-blue-600 py-2 rounded cursor-pointer">
                SEARCH
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BUS UI */}
      {activeTab === "bus" && (
        <div className="lg:h-100 md:h-115 mx-5 bg-center relative" style={{ backgroundImage: `url(${busbg})` }}>
          <div className="absolute top-16 w-full px-10">
            <div className="bg-blue-950 p-6 rounded-xl text-white grid gap-4">
                <div className="lg:flex justify-between gap-5 mt-5">
                    <div className="grid w-full">
                        <label>from</label>
                        <input placeholder="From City" className="bg-white h-10 rounded px-2 text-black"
                        value={from}onChange={e => setFrom(e.target.value)}/>
                        {err.from && <p className="text-red-400 text-sm">{err.from}</p>}
                    </div>
                    <div className="grid w-full">
                        <label>to</label>
                        <input placeholder="To City" className="bg-white h-10 rounded px-2 text-black"
                        value={to}onChange={e => setTo(e.target.value)}/> 
                        {err.to && <p className="text-red-400 text-sm">{err.to}</p>}
                    </div>
                </div>
                <div className="flex gap-5">
                    <div className="w-full"><DateBox label="Travel Date" value={busDate} setValue={setBusDate} />{err.busDate && <p className="text-red-400">{err.busDate}</p>}</div>
                    <div className="w-full"><Counter label="Passengers" value={passengers} setValue={setPassengers} /></div>
                </div>                         
                <button onClick={handleBusSearch} className="bg-blue-600 py-2 rounded cursor-pointer">
                  SEARCH
                </button>
            </div>
          </div>
        </div>
      )}

      {/* bottom div */}
      <div className="m-10 text-center">
        <h1 className="text-2xl font-bold">
          {activeTab === "flight" && "Book Flight Tickets Online"}
          {activeTab === "hotel" && "Book Hotels Online"}
          {activeTab === "bus" && "Book Bus Tickets Online"}
        </h1>
        <p>
          {activeTab === "flight" && "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio nihil sint optio alias assumenda enim culpa natus officia! reprehenderit nisi quia id beatae dolore repellat minima aspernatur velit excepturi. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore neque officiis, nam, piente reiciendis repudiandae repellendus nisi hic ipsam doloribus ex dolorum temporibus qui. Adipisci alias praesentium "}
          {activeTab === "hotel" && "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio nihil sint optio alias assumenda enim culpa natus officia! reprehenderit nisi quia id beatae dolore repellat minima aspernatur velit excepturi. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Inventore neque officiis, nam, piente reiciendis repudiandae repellendus nisi hi."}
          {activeTab === "bus" && "Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio nihil sint optio alias assumenda enim culpa"}
        </p>
      </div>
    </div>
  );
};



export default BookingPage;