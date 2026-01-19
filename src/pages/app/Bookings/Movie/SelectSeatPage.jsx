import { FaRegStar } from "react-icons/fa";
import { PiGreaterThan } from "react-icons/pi";
import { HiOutlineTicket } from "react-icons/hi";
import { PiLessThan } from "react-icons/pi";
import { LuBuilding2 } from "react-icons/lu";
import { useState } from "react";
import { RiSofaLine } from "react-icons/ri";
import Img from "@assets/Images/Image 2025.jpeg";
import { useNavigate } from "react-router-dom";
import MovieDetails from "../../../../components/SelectSeatPage/moviedetails";
import TheaterDetailsComp from "../../../../components/SelectSeatPage/theaterdetails";
import { TiTick } from "react-icons/ti";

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

  return (
    <>
      <div className="mt-5">
        <div className="">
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

        <div className="flex justify-center shadow-2xl bg-gray-100 p-3 gap-3 ">
          <button
            className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-gray-800 cursor-pointer"
            onClick={() => navigate("/SelectShow")}
          >
            <div className="text-center text-white">1</div>
          </button>
          <h1 className="mt-2 text-sm">Select Show</h1>
          <PiGreaterThan className=" mt-3 text-sm" />

          <button
            className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-gray-800 cursor-pointer"
            onClick={() => navigate("/SelectedSeats")}
          >
            <div className="text-center text-white">
              <TiTick className=" w-6 h-6" />
            </div>
          </button>
          <h1 className="mt-2 text-sm">Select Seat</h1>

          <PiGreaterThan className=" mt-3 text-sm" />

          <button
            className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-gray-800 cursor-pointer"
            onClick={() => navigate("/FoodandDrinks")}
          >
            <div className="text-center text-white">3</div>
          </button>
          <h1 className="mt-2 text-sm">Food & Drinks</h1>

          <PiGreaterThan className=" mt-3 text-sm" />

          <button
            className=" p-2 w-10 rounded-3xl bg-linear-to-r from-gray-900 to-gray-800 cursor-pointer"
            onClick={() => navigate("/Payments")}
          >
            <div className="text-center text-white">4</div>
          </button>
          <h1 className="mt-2 text-sm">Payment</h1>
        </div>

        <div className=" mt-10 w-full rounded-2xl shadow-2xl">
          <div className="flex mt-3 gap-4">
            <RiSofaLine className="w-5 h-5 mt-1 ml-3" />
            <h1 className=" font-bold mb-1">Select Seats</h1>
            <h1 className="font-bold absolute right-10">
              {selectedSeats.length} selected
            </h1>
          </div>
        </div>

        <div className="flex mt-5 gap-3 text-center">
          <div className="rounded-2xl shadow-2xl  p-6 w-100 ">
            <div className="font-bold">
              <h1>₹300 Delux</h1>
              <h1 className="text-gray-600">J-H (45 available)</h1>
            </div>
          </div>

          <div className="rounded-2xl shadow-2xl  p-6 w-100">
            <div className="font-bold">
              <h1>₹200 Regular</h1>
              <h1 className="text-gray-600">G-E (45 available)</h1>
            </div>
          </div>

          <div className="rounded-2xl shadow-2xl p-6 w-100">
            <div className="font-bold">
              <h1>₹160 Economy</h1>
              <h1 className="text-gray-600"> D-A (60 available)</h1>
            </div>
          </div>
        </div>

        <div className="w-full mt-5 h-1 rounded-3xl bg-gray-600"></div>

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

          <div className="flex gap-2 justify-center mb-2">
            <div className="  border rounded-xl p-3 mt-4 bg-white"></div>
            <h1 className="mt-4.5 text-sm">Available</h1>
            <div className=" ml-3 rounded-xl p-3 w-4  mt-4 bg-green-500"></div>
            <h1 className="mt-4.5 text-sm">Selected</h1>
            <div className=" bg-gray-700 ml-3 rounded-xl p-3 w-4  mt-4"></div>
            <h1 className="mt-4.5 text-sm">Booked</h1>
          </div>
        </div>

        <div className=" m-1 shadow-2xl rounded-2xl p-8 ">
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

            <button
              className="flex flex-row justify-center cursor-pointer hover:shadow-2xl bg-green-400 p-2 font-bold rounded-xl  "
              onClick={() => navigate("Food&DrinksPage")}
            >
              <div className="text-center">
                Continue{" "}
                <PiGreaterThan className=" display : inline-block ml-2 " />
              </div>
            </button>

            <button
              className="flex flex-row justify-center border cursor-pointer hover:shadow-2xl rounded-3xl p-4 py-2 font-bold "
              onClick={() => navigate("SelectShowPage")}
            >
              <div>
                <PiLessThan className=" display : inline-block mr-3 mb-0.5 " />{" "}
                Back
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SelectedSeatsComp;
