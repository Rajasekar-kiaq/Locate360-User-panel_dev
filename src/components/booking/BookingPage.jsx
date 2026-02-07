import React, { useEffect, useState } from "react";
import { useNavigate , useLocation} from "react-router-dom";
import flightbg from "@/assets/booking/flight_bg.jpg";
import hotelbg from "@/assets/booking/hotel_bg.jpg";
import busbg from "@/assets/booking/bus_bg.jpg";
import { useForm } from "react-hook-form";
const BookingPage = () => {
  const navigate = useNavigate();
  const location=useLocation()
  const [activeTab, setActiveTab] = useState("flight");

  // flight state
  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [date, setDate] = useState(""); //aslo work in hotel and bus
  const [adult, setAdult] = useState(1); // also hotel adult
  const [child, setChild] = useState(0); //also hotel children
  const [infant, setInfant] = useState(0);
  // hotel state
  const [checkout, setCheckout] = useState("");
  const [rooms, setRooms] = useState(1);

  const sumNights = (date, checkout) => {
    if (!date || !checkout) return 0;
    const [, inmm, indd] = date.split("-").map(Number);
    const [, outmm, outdd] = checkout.split("-").map(Number);
    const inTotal = inmm * 31 + indd;
    const outTotal = outmm * 31 + outdd;
    const diff = outTotal - inTotal;
    return diff;
  };

  const passengerTotal = Number(adult) + Number(child) + Number(infant);
  const ticketShow =()=>{
    navigate("/ViewTicket")
  }

  useEffect(()=>{
    if (location.state?.type) {
      setActiveTab(location.state.type)
    }
    const totalNights = sumNights(date, checkout)
    setNights(totalNights)
  },[date, checkout, location.state]);

  const [nights, setNights] = useState(0);

  const [err, setErr] = useState({});

  const handleFlightSearch = () => {
    navigate("AvailableBooking", {
      state: { type: "flight", departure, arrival , date, adult, child,infant,passengerTotal }
    });
  };
  
  const handleHotelSearch = () => {
    navigate("AvailableBooking", {
      state: { type: "hotel", arrival, date, checkout, nights, rooms, adult, child,passengerTotal }
    });
  };

  const handleBusSearch = () => {
    navigate("AvailableBooking", {
      state: { type: "bus", departure, arrival, date,adult,passengerTotal }
    });
  };

  // counters and date
  const Counter = ({ label, value, setValue }) => (
  <div>
    <label>{label}</label>
    <div className="flex justify-between bg-white text-black h-10 rounded px-3">
      <button onClick={() => value > 0 && setValue(value - 1)}> - </button>
      <p className="mt-2">{value}</p>
      <button onClick={() => value < 12 && setValue(value + 1)}> + </button>
    </div>
  </div>
);
  const DateBox = ({ label, value, setValue }) => (
    <div>
      <label>{label}</label>
      <input type="date" className="bg-white w-full h-10 rounded px-2 text-black" value={value} onChange={e => setValue(e.target.value)} />
    </div>
  );

  const { register, handleSubmit, formState: { errors } } = useForm()
  return (
    <div className="bg-white min-h-screen">

      {/* button */}
      <div className="mx-10 flex justify-between gap-5 mt-5">
        <div>
          {["flight", "hotel", "bus"].map(tab => (
          <button key={tab} onClick={() => {
            setActiveTab(tab);
            setErr({});
          }}
            className={`px-5 py-2 rounded-md cursor-pointer capitalize ${activeTab === tab ? "bg-black text-white" : "hover:bg-gray-200"}`}>
            {tab}
          </button>
        ))}
        </div>
        
        <div className="text-end">
          <button className="bg-black py-1 px-3 text-white rounded-md font-semibold cursor-pointer hover:bg-gray-900" onClick={ticketShow}>
             Show Ticket
          </button>
      </div>
      </div>
      

      {/* FLIGHT UI */}
      {activeTab === "flight" && (
        <div
          className="lg:h-115 md:h-160 mx-5 bg-center relative"
          style={{ backgroundImage: `url(${flightbg})` }}
        >
          <div className="absolute top-16 w-full px-10">
            <form className="bg-blue-950 p-6 rounded-xl text-white grid gap-4" onSubmit={handleSubmit(handleFlightSearch)}>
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
                  <input className="w-full bg-white h-10 rounded px-2 mt-2 text-black capitalize"
                    value={departure} type="text" placeholder="Type Depature City"
                    {...register("departure", { required: "Enter departure city", pattern: { value: /^[A-Za-z\s]+$/, message: "only Alphabets allowed" } })}
                    onChange={e => setDeparture(e.target.value)}
                  />
                  {errors.departure && <p className="text-red-400 text-sm">{errors.departure.message}</p>}
                </div>

                <div className="w-full">
                  <label>* Going To - Type Destination City</label>
                  <input className="w-full bg-white h-10 rounded px-2 mt-2 text-black capitalize"
                    value={arrival} type="text" placeholder="Type Destination City"
                    {...register("arrival", { required: "Enter arrival city", pattern: { value: /^[A-Za-z\s]+$/, message: "only Alphabets allowed" } })}
                    onChange={e => setArrival(e.target.value)}
                  />
                  {errors.arrival && <p className="text-red-400 text-sm">{errors.arrival.message}</p>}
                </div>
              </div>

              <div className="lg:flex justify-between md:grid grid-cols-2 gap-5 mt-2">
                <div className="w-full"> <DateBox label="*Departure Date" value={date} setValue={setDate} />
                  {err.date && <p className="text-red-400 text-sm">{err.date}</p>}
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
                  <button className="text-blue-600 text-sm font-semibold cursor-pointer" onClick={() => navigate()}>+ Class of travel</button>
                </div>
                <div className="items-end">
                  <button className="bg-blue-600 px-10 cursor-pointer py-2 rounded-md text-white text-sm" type="submit"> SEARCH </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* HOTEL UI */}
      {activeTab === "hotel" && (
        <div className="lg:h-120 md:h-140 mx-5 bg-center relative" style={{ backgroundImage: `url(${hotelbg})` }}>
          <div className="absolute top-16 w-full px-10">
            <form className="bg-blue-950 p-6 rounded-xl text-white grid gap-4" onSubmit={handleSubmit(handleHotelSearch)}>
              <div>
                <label>Destination</label>
                <input className="bg-white w-full h-10 rounded px-2 text-black capitalize" value={arrival}
                  {...register("arrival", { required: "Enter destination", pattern: { value: /^[A-Za-z\s]+$/, message: "only Alphabets allowed" } })} onChange={e => setArrival(e.target.value)} />
                {errors.arrival && <p className="text-red-400 text-sm">{errors.arrival.message}</p>}
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="grid"> <DateBox label="Check-In" value={date} setValue={setDate} />
                  {err.date && <p className="text-red-400 text-sm">{err.date}</p>} </div>
                <div className="grid"> <DateBox label="Check-Out" value={checkout} setValue={setCheckout} />
                  {err.checkout && <p className="text-red-400 text-sm">{err.checkout}</p>} </div>
                <Counter label="Nights" value={nights} setValue={setNights} />
                <Counter label="Rooms" value={rooms} setValue={setRooms} />
              </div>
              <div className="flex gap-5">
                <div className="w-full bg-gray-600 rounded-xl p-2"><Counter label="Rooms 1 - Adult 12*" value={adult} setValue={setAdult} /></div>
                <div className="w-full bg-gray-600 rounded-xl p-2"><Counter label="Children 0-12" value={child} setValue={setChild} /></div>
              </div>
              <button type="submit" className="bg-blue-600 py-2 rounded cursor-pointer">
                SEARCH
              </button>
            </form>
          </div>
        </div>
      )}

      {/* BUS UI */}
      {activeTab === "bus" && (
        <div className="lg:h-100 md:h-115 mx-5 bg-center relative" style={{ backgroundImage: `url(${busbg})` }}>
          <div className="absolute top-16 w-full px-10">
            <form className="bg-blue-950 p-6 rounded-xl text-white grid gap-4" onSubmit={handleSubmit(handleBusSearch)}>
              <div className="lg:flex justify-between gap-5 mt-5">
                <div className="grid w-full">
                  <label>From</label>
                  <input placeholder="Type From City" className="bg-white h-10 rounded px-2 text-black capitalize" value={departure} type="text"
                    {...register("departure", { required: "Enter from city", pattern: { value: /^[A-Za-z\s]+$/, message: "only Alphabets allowed" } })}
                    onChange={e => setDeparture(e.target.value)} />
                  {errors.departure && <p className="text-red-400 text-sm">{errors.departure.message}</p>}
                </div>
                <div className="grid w-full">
                  <label>To</label>
                  <input placeholder="Type To City" className="bg-white h-10 rounded px-2 text-black capitalize"
                    value={arrival} type="text"
                     {...register("arrival", { required: "Enter to city", pattern: { value: /^[A-Za-z\s]+$/, message: "only Alphabets allowed" } })}
                    onChange={e => setArrival(e.target.value)} />
                  {errors.arrival && <p className="text-red-400 text-sm">{errors.arrival.message}</p>}
                </div>
              </div>
              <div className="flex gap-5">
                <div className="w-full"><DateBox label="Travel Date" value={date} setValue={setDate} />{err.date && <p className="text-red-400">{err.date}</p>}</div>
                <div className="w-full"><Counter label="Passengers" value={adult} setValue={setAdult} /></div>
              </div>
              <button type="submit" className="bg-blue-600 py-2 rounded cursor-pointer">
                SEARCH
              </button>
            </form>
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