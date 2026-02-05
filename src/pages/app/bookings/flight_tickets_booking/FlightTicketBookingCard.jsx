import { useState } from "react";
import Img4 from "@/assets/flight_booking_tickets_card/flight_booking.jpg";
import FlightTicketsBookingNavbar from "@/components/flight_ticket_booking/FlightTicketsBookingNavbar";

export default function FlightTicketBookingCard() {
  const [tripType, setTripType] = useState("oneway");
  const [adult, setAdult] = useState(1);
  const [child, setChild] = useState(0);
  const [infant, setInfant] = useState(0);

  const total = adult + child + infant;

  const increment = (type) => {
    if (total >= 9) return;
    if (type === "adult") setAdult(adult + 1);
    if (type === "child") setChild(child + 1);
    if (type === "infant") setInfant(infant + 1);
  };

  const decrement = (type) => {
    if (type === "adult" && adult > 1) setAdult(adult - 1);
    if (type === "child" && child > 0) setChild(child - 1);
    if (type === "infant" && infant > 0) setInfant(infant - 1);
  };

  return (
    <>
      <FlightTicketsBookingNavbar />
      <div
        className="w-full md:px-10 px-2 py-4"
        style={{ backgroundImage: `url(${Img4})` }}
      >
        <div className="bg-black bg-opacity-90 rounded-2xl p-6 w-full max-w-7xl mx-auto text-white mt-10">
          <div className="flex gap-6 border-b border-gray-500 pb-3 mb-4">
            <button
              onClick={() => setTripType("oneway")}
              className={`font-semibold pb-1 ${
                tripType === "oneway"
                  ? "border-b-2 border-white text-white"
                  : "text-gray-300"
              }`}
            >
              One Way
            </button>
            <button
              onClick={() => setTripType("return")}
              className={`font-semibold pb-1 ${
                tripType === "return"
                  ? "border-b-2 border-white text-white"
                  : "text-gray-300"
              }`}
            >
              Return Journey
            </button>
            <span className="text-gray-300 text-sm mt-1 ">
              * denotes mandatory fields
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium">
                * Leaving From - Type Departure City
              </label>
              <input
                type="text"
                placeholder="Type Departure City"
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                * Going To - Type Destination City
              </label>
              <input
                type="text"
                placeholder="Type Destination City"
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">* Departure</label>
              <input
                type=""
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-sm font-medium">Adult 12+</label>
                <div className="flex items-center bg-white rounded-md mt-2 p-3 w-full">
                  <button
                    className="px-3 text-black"
                    onClick={() => decrement("adult")}
                  >
                    -
                  </button>
                  <input
                    className="w-full text-center outline-none text-black"
                    value={adult}
                    readOnly
                  />
                  <button
                    className="px-3 text-black"
                    onClick={() => increment("adult")}
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Children 2-12</label>
                <div className="flex items-center bg-white rounded-md mt-2 p-3 w-full">
                  <button
                    className="px-3 text-black"
                    onClick={() => decrement("child")}
                  >
                    -
                  </button>
                  <input
                    className="w-full text-center outline-none text-black"
                    value={child}
                    readOnly
                  />
                  <button
                    className="px-3 text-black"
                    onClick={() => increment("child")}
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Infants 0-2</label>
                <div className="flex items-center bg-white rounded-md mt-2 p-3 w-full">
                  <button
                    className="px-3 text-black"
                    onClick={() => decrement("infant")}
                  >
                    -
                  </button>
                  <input
                    className="w-full text-center outline-none text-black"
                    value={infant}
                    readOnly
                  />
                  <button
                    className="px-3 text-black"
                    onClick={() => increment("infant")}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="text-gray-300 text-xs mt-4">
            Maximum 9 travellers allowed (Adults + Children + Infants)
          </p>

          <div className="flex justify-between items-center mt-4">
            <button className="text-sky-800 underline text-sm hover:text-blue-400">
              + Class of travel
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-md text-white font-semibold">
              SEARCH
            </button>
          </div>
        </div>
      </div>

      <section className="w-full max-w-6xl mx-auto  mt-16 mb-10 px-4">
        <h2 className="text-3xl font-bold text-black mb-4 text-center">
          Book Flight Tickets Online with LocalFind
        </h2>
        <p className="text-gray-600 leading-relaxed">
          The faster life moves the faster we need to. LocalFind now brings to
          you a quick and easy way to book flights online. With an excellent
          range of airlines to choose from, finding the flight to suit your
          preference and schedule just got easier. We furnish you with all the
          details of your flight and offer you convenience through the entire
          flight booking process.
        </p>
      </section>
    </>
  );
}