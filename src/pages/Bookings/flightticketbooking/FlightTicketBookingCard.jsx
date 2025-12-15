import { useState } from "react";

export default function FlightBookingCard() {
  const [activeTab, setActiveTab] = useState("flight");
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
    <div className="w-full min-h-screen bg-gray-100">

      <div className="w-full bg-white shadow">
        <div className="max-w-7xl mx-auto flex items-center gap-6 px-6 py-4">

          <button
            onClick={() => setActiveTab("flight")}
            className={
              "text-sm font-semibold " +
              (activeTab === "flight"
                ? "text-black border-b-2 border-black pb-1"
                : "text-gray-500 hover:text-black")
            }  >
            Flight
          </button>

          <button
            onClick={() => setActiveTab("hotel")}
            className={
              "text-sm font-semibold " +
              (activeTab === "hotel"
                ? "text-black border-b-2 border-black pb-1"
                : "text-gray-500 hover:text-black")
            }  >
            Hotel
          </button>

          <button
            onClick={() => setActiveTab("bus")}
            className={
              "text-sm font-semibold " +
              (activeTab === "bus"
                ? "text-black border-b-2 border-black pb-1"
                : "text-gray-500 hover:text-black")
            } >
            Bus
          </button>

        </div>
      </div>

      {activeTab === "flight" && (
        <div className="bg-black bg-opacity-90 rounded-2xl p-6 w-full max-w-7xl mx-auto text-white mt-8">

          <div className="flex gap-6 border-b border-gray-500 pb-3 mb-4">

            <button
              onClick={() => setTripType("oneway")}
              className={
                "font-semibold pb-1 " +
                (tripType === "oneway"
                  ? "border-b-2 border-white text-white"
                  : "text-gray-300")
              } >
              One Way
            </button>

            <button
              onClick={() => setTripType("return")}
              className={
                "font-semibold pb-1 " +
                (tripType === "return"
                  ? "border-b-2 border-white text-white"
                  : "text-gray-300")
              } >
              Return Journey
            </button>

            <span className="text-gray-300 text-sm mt-1">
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
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                * Going To - Type Destination City
              </label>
              <input
                type="text"
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none" />
            </div>

            <div>
              <label className="text-sm font-medium">* Departure</label>
              <input
                type="date"
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none"  />
            </div>

            <div className="grid grid-cols-3 gap-3">

              <div>
                <label className="text-sm font-medium">Adult 12+</label>
                <div className="flex items-center bg-white rounded-md mt-2 p-3">
                  <button onClick={() => decrement("adult")} className="px-3 text-black">-</button>
                  <input value={adult} readOnly className="w-full text-center text-black outline-none" />
                  <button onClick={() => increment("adult")} className="px-3 text-black">+</button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Children 2-12</label>
                <div className="flex items-center bg-white rounded-md mt-2 p-3">
                  <button onClick={() => decrement("child")} className="px-3 text-black">-</button>
                  <input value={child} readOnly className="w-full text-center text-black outline-none" />
                  <button onClick={() => increment("child")} className="px-3 text-black">+</button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Infants 0-2</label>
                <div className="flex items-center bg-white rounded-md mt-2 p-3">
                  <button onClick={() => decrement("infant")} className="px-3 text-black">-</button>
                  <input value={infant} readOnly className="w-full text-center text-black outline-none" />
                  <button onClick={() => increment("infant")} className="px-3 text-black">+</button>
                </div>
              </div>

            </div>
          </div>

          <p className="text-gray-300 text-xs mt-4">
            Maximum 9 travellers allowed
          </p>

          <div className="flex justify-between items-center mt-4">
            <button className="text-sky-400 underline text-sm">
              + Class of travel
            </button>
            <button className="bg-blue-600 px-8 py-3 rounded-md font-semibold">
              SEARCH
            </button>
          </div>

  <section className="w-full bg-white py-10 mt-10">
  <div className="max-w-6xl mx-auto text-center px-4">

    <h2 className="text-2xl font-semibold text-gray-900 mb-4">
      Book Flight Tickets Online with LocalFind
    </h2>

    <p className="text-gray-600 text-sm leading-relaxed max-w-4xl mx-auto">
      The faster life moves the faster we need to. LocalFind now brings to you a quick and easy
      way to book flights online. With an excellent range of airlines to choose from, finding
      the flight to suit your preference and schedule just got easier. We furnish you with all
      the details of your flight and offer you convenience through the entire flight booking
      process.
    </p>

  </div>
</section>

        </div>
      )}

    </div>
  );
}
