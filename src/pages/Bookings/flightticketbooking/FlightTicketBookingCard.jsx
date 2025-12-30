import { useState } from "react";
import { useNavigate } from "react-router-dom";

const FlightBookingCard = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("flight");
  const [tripType, setTripType] = useState("oneway");

  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
  });

  const [passengers, setPassengers] = useState({
    adult: 1,
    child: 0,
    infant: 0,
  });

  const total = passengers.adult + passengers.child + passengers.infant;

  const tabs = ["flight", "hotel", "bus"];

  const passengerConfig = [
    { key: "adult", label: "Adult 12+", min: 1 },
    { key: "child", label: "Children 2-12", min: 0 },
    { key: "infant", label: "Infants 0-2", min: 0 },
  ];

  const increment = (type) => {
    if (total >= 9) return;
    setPassengers((prev) => ({
      ...prev,
      [type]: prev[type] + 1,
    }));
  };

  const decrement = (type, min) => {
    setPassengers((prev) => ({
      ...prev,
      [type]: prev[type] > min ? prev[type] - 1 : prev[type],
    }));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    if (!form.from || !form.to || !form.date) {
      alert("Please fill all mandatory fields");
      return;
    }

    navigate("/dashboard", {
      state: {
        tripType,
        passengers,
        form,
      },
    });
  };

  return (
    <div className="w-full min-h-screen bg-gray-100">
      <div className="w-full bg-white shadow">
        <div className="max-w-7xl mx-auto flex items-center gap-6 px-6 py-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={
                "text-sm font-semibold capitalize " +
                (activeTab === tab
                  ? "text-black border-b-2 border-black pb-1"
                  : "text-gray-500 hover:text-black")
              }
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "flight" && (
        <div className="bg-black bg-opacity-90 rounded-2xl p-6 w-full max-w-7xl mx-auto text-white mt-8">
          <div className="flex gap-6 border-b border-gray-500 pb-3 mb-4">
            {["oneway", "return"].map((type) => (
              <button
                key={type}
                onClick={() => setTripType(type)}
                className={
                  "font-semibold pb-1 capitalize " +
                  (tripType === type
                    ? "border-b-2 border-white text-white"
                    : "text-gray-300")
                }
              >
                {type === "oneway" ? "One Way" : "Return Journey"}
              </button>
            ))}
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
                name="from"
                value={form.from}
                onChange={handleChange}
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                * Going To - Type Destination City
              </label>
              <input
                name="to"
                value={form.to}
                onChange={handleChange}
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">* Departure</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full mt-2 p-3 rounded-md bg-white text-black outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {passengerConfig.map(({ key, label, min }) => (
                <div key={key}>
                  <label className="text-sm font-medium">{label}</label>
                  <div className="flex items-center bg-white rounded-md mt-2 p-3">
                    <button
                      onClick={() => decrement(key, min)}
                      className="px-3 text-black"
                    >
                      -
                    </button>
                    <input
                      value={passengers[key]}
                      readOnly
                      className="w-full text-center text-black outline-none"
                    />
                    <button
                      onClick={() => increment(key)}
                      className="px-3 text-black"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-gray-300 text-xs mt-4">
            Maximum 9 travellers allowed
          </p>

          <div className="flex justify-between items-center mt-4">
            <button className="text-sky-400 underline text-sm">
              + Class of travel
            </button>

            <button
              onClick={handleSearch}
              className="bg-blue-600 px-8 py-3 rounded-md font-semibold"
            >
              SEARCH
            </button>
          </div>

          <div className="w-full bg-white py-10 mt-10">
            <div className="max-w-6xl mx-auto text-center px-4">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Book Flight Tickets Online with Locate360
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed max-w-4xl mx-auto">
                The faster life moves the faster we need to. Locate360 now brings
                to you a quick and easy way to book flights online with an
                excellent range of airlines to choose from.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlightBookingCard;
