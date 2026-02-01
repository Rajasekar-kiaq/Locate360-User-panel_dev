import { FaRegStar } from "react-icons/fa";
import { PiGreaterThan } from "react-icons/pi";
import { HiOutlineTicket } from "react-icons/hi";
import { PiLessThan } from "react-icons/pi";
import { LuBuilding2 } from "react-icons/lu";
import { useState } from "react";
import { RiSofaLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import MovieDetails from "@/components/SelectSeatPage/moviedetails";
import TheaterDetailsComp from "@/components/SelectSeatPage/theaterdetails";
import { TiTick } from "react-icons/ti";
import React from "react";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

const SelectedSeatsComp = () => {
  const navigate = useNavigate();

  const [DetailsMovie, setDetailsMovie] = useState({
    Moviename: "The Quantum Paradox",
    Duration: "2h 30m",
    Certificate: "UA",
    Movieyear: 2025,
    Genre: "Sci-Fi, Thriller",
  });

  const [DetailsTheater, setDetailsTheater] = useState({
    moviename: "The Quantum Paradox",
    Genre: "Sci-Fi, Thriller",
    Theatername: "PVR Cinemas Downtown",
    Date: "Tomorrow Nov 20",
    Timing: "10:00 AM",
  });
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
  const seatsPerRow = 15;

  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId],
    );
  };

  const seatPricemap = {
    J: 300,
    I: 300,
    H: 300,
    G: 200,
    F: 200,
    E: 200,
    D: 160,
    C: 160,
    B: 160,
    A: 160,
  };

  const ConvPricemap = {
    J: 39,
    I: 39,
    H: 39,
    G: 29,
    F: 29,
    E: 29,
    D: 19,
    C: 19,
    B: 19,
    A: 19,
  };

  const totalSeatPrice = selectedSeats.reduce(
    (sum, seat) => sum + seatPricemap[seat[0]],
    0,
  );

  const ConvinenceFees = selectedSeats.reduce(
    (sum1, seat) => sum1 + ConvPricemap[seat[0]],
    0,
  );

  const stepperdetails = [
    { id: 1, name: "Select Show", no: 1, navi: "/Selectshow" },
    {
      id: 2,
      name: "Select Seat",
      no: <TiTick className="w-6 h-6" />,
      navi: "/Selectseat",
    },
    { id: 3, name: "Food & Drinks", no: 3, navi: "/Food&drinks" },
    { id: 4, name: "Payment", no: 4, navi: "/payment" },
  ];

  const ticdetails = [
    { id: 1, amount: "₹300 Delux", name: "J-H (45 available)" },
    { id: 2, amount: "₹200 Delux", name: "G-E (45 available)" },
    { id: 3, amount: "₹160 Delux", name: "D-A (60 available)" },
  ];
  const availabledetails=[
    {id:1, bgcolor:"bg-gray-200", name:"Available"},
    {id:2, bgcolor:"bg-green-500", name:"Selected"},
    {id:3, bgcolor:"bg-gray-700", name:"Booked"},

  ]
  return (
    <>
      <div className="mt-5 px-18">
         {/* <div className=""> 
          <MovieDetails value={DetailsMovie} />
        </div>

       <div className="shadow-2xl bg-gray-200 p-3">
          <div className="flex gap-4 ">
            <button className="flex gap-2 ml-4 text-sm mt-1">
              {" "}
              <PiLessThan className="w-3 h-3 mt-2" />
              <h1 className="mt-0.5" onClick={() => navigate("/")}>
                Back
              </h1>
            </button>
            <div className=" p-3 w-10 rounded-2xl bg-linear-to-r from-gray-900 to-gray-800">
              <LuBuilding2 className="text-white" />
            </div>
            <div className="font-bold text-2xl mt-0.5">Locate360</div>
          </div>
        </div>

  
         <div className=" flex flex-row justify-center gap-12 md:gap-4 mt-6 mb-4  rounded-md"> 
                 { stepperdetails.map((item) => (
                 <div key={item.id} className="flex justify-center gap-1 ">
                   <div
                  className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-gray-800 cursor-pointer"
                  onClick={() => navigate(item.navi)}>
                  <div className="text-center text-white">{item.no}</div>

                  </div>
                   <button className=" display : inline-block mr-3 font:black hover:scale-105 font-bold" onClick={()=>navigate(item.navi)}> {item.name}</button>
                   <PiGreaterThan className=" display : inline-block text-gray-500 mt-3" />
                 </div>
                 )) }
             </div>*/}

        <div className=" px-10 mt-10 w-full rounded-2xl shadow-lg">
          <div className="flex justify-between text-lg py-4 gap-4">
           <div className="font-bold"> <RiSofaLine className="w-5 h-5  ml-3  mb-1 display : inline-block" /> Select Seats </div>
            <h1 className="font-bold ">
              {selectedSeats.length} selected
            </h1>
          </div>
        </div>

        <div className="flex mt-5 mb-4 gap-3 text-center">
          {ticdetails.map((items) => (
            <div key={items.id} className="rounded-2xl shadow-2xl  p-6 w-full ">
              <div className="font-bold">
        
                  <h1>{items.amount}</h1>
                  <h1 className="text-gray-600">{items.name}</h1>
              
              </div>
            </div>
          ))}
        </div>

        {/* <div className="w-full px-14 mt-5 h-1 rounded-3xl bg-gray-600"></div> */}

        <h1 className="text-sm  text-center mt-2 text-gray-700">
          Screen this way
        </h1>

        <div className=" ml-2 mt-4  bg-white shadow-xl p-1 rounded-2xl  ">
          <h1 className="font-bold text-2xl mt-4 ml-5 lg:text-center ">
            {" "}
            Select Seats
          </h1>
          <div className=" rounded-md p-2 ">
            <div className=" flex flex-col ml-5 mt-4 lg:items-center ">
              {rows.map((row) => (
                <div key={row} className="flex mb-2 items-center">
                  <span className="w-6 mr-2  font-bold">{row}</span>
                  {Array.from({ length: seatsPerRow }, (_, i) => {
                    const seatId = `${row}${i + 1}`;
                    const isSelected = selectedSeats.includes(seatId);
                    return (
                      <div
                        key={seatId}
                        className={`w-8 h-6 m-1  flex items-center justify-center rounded cursor-pointer
                    ${isSelected ? "bg-green-500 text-white" : "bg-gray-200 shadow-md hover:bg-yellow-200"}
                    `}
                        onClick={() => toggleSeat(seatId)}
                      >
                        {i + 1}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

       
          <div className="flex  gap-3 justify-center mb-2">
            {availabledetails.map((items)=>(
                <div key={items.id} className="flex justify-center gap-3">

              
              <div className={`border rounded-full  w-8 h-8 mt-4 ${items.bgcolor}`}></div>
              <h1 className="mt-5 text-sm">{items.name}</h1>
                </div>

))}
</div>
            </div>

        <div className=" m-1 shadow rounded-2xl p-8 mt-6 mb-10">
          <div className=" flex flex-col gap-4 ">
            <p className=" font-bold text-xl">
              {" "}
              <HiOutlineTicket className=" display : inline-block" /> Booking
              Summary{" "}
            </p>

            <TheaterDetailsComp value={DetailsTheater} />

            <div className="font-bold text-2xl">
              Selected Seats ({selectedSeats.length})
            </div>
            <div className="text-gray-600">
              Selected Seats: {selectedSeats.join(", ")}
            </div>
            <div className="flex gap-2">
              Tickets :<div> {selectedSeats.length}</div>
            </div>

            <hr className=" text-gray-400" />

            <div className=" flex flex-col gap-2 mt-2">
              <div className=" flex flex-row justify-between">
                <div> Subtotal</div>
                <div> ₹ {totalSeatPrice}</div>
              </div>
              <div className=" flex flex-row justify-between">
                <div> Convinience Fee</div>
                <div> ₹ {ConvinenceFees}</div>
              </div>
              <hr className=" text-gray-400" />
            </div>
            <div className=" flex flex-row justify-between font-bold text-xl">
              <div>Total Amount</div>
              <div> ₹ {totalSeatPrice + ConvinenceFees}</div>
            </div>

             {/* <div className="mx-4">
              <button
                onClick={() => navigate("/food&drinks")}
                className="flex justify-center font-medium cursor-pointer w-full gap-3 bg-gray-800 hover:bg-black rounded-xl text-white text-sm p-2 my-4"
              >
                <div>Continue</div>
                <IoIosArrowForward className="my-1" />
              </button>
              <button
                onClick={() => navigate("/selectseats")}
                className="flex justify-center hover:bg-gray-100 cursor-pointer w-full gap-3 border border-gray-300 rounded-xl text-sm p-2 my-4 font-medium"
              >
                <div>Back</div>
                <IoIosArrowBack className="my-auto" />
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default SelectedSeatsComp;
