import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const AvailableBooking = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const flightDetails = [
    {
      flightName: "Indigo 6E-2345",
      rating: "4.5",
      departureTime: "06:00 AM",
      departureCity: state?.departure,
      duration: "2h:20m",
      arrivalTime: "08:30 AM",
      arrivalCity: state?.arrival,
      price: "4500",
    },
    {
      flightName: "Air India Al-865",
      rating: "4.3",
      departureTime: "09:15 AM",
      departureCity: state?.departure,
      duration: "2h:20m",
      arrivalTime: "11:45 AM",
      arrivalCity: state?.arrival,
      price: "5200",
    },
  ];

  //   hotel
  const city = ["chennai", "mumbai", "madurai", "delhi", "kerala"];
  const hotelDetails = [
    {
      destination: state?.destination,
      hotelName: "Tahje",
      rating: "4.5",
      checkin: state?.checkin,
      checkout: state?.checkout,
      night: state?.night,
      room: state?.room,
      adult: state?.adult,
      child: state?.child,
      price: "3500",
    },
  ];
  const isCityAvailable =
    state?.destination && city.includes(state.destination.toLowerCase());

  //   bus

  const busDetails = [
    {
      busName: "BRL Travels",
      busrating: "4.2",
      busdepartureTime: "08:00 pm",
      busdepartureCity: state?.from,
      busduration: "12h",
      busarrivalTime: "08:00 AM",
      busarrivalCity: state?.to,
      busstops: "2 Stops",
      busprice: "1200",
    },
    {
      busName: "Volvo AC Sleeper",
      busrating: "4.6",
      busdepartureTime: "10:00 pM",
      busdepartureCity: state?.from,
      busduration: "12h",
      busarrivalTime: "10:00 AM",
      busarrivalCity: state?.to,
      busstops: "1 stop",
      busprice: "1500",
    },
  ];

  const handleSearch = (flightName) => {
    navigate("PassengerDetails", {
      state: {
        flightName,
      },
    });
  };
  return (
    <>
      <div className="bg-gray-100 p-5 rounded-lg">
        <div className="flex gap-5">
          <div className="basis-2/3">
            {/* flight */}
            {state?.type === "flight" &&
              flightDetails.map((item, index) => (
                <div className="bg-white rounded-md m-5 p-4">
                  <div className="flex gap-2 items-center">
                    <div className="bg-blue-100 rounded-lg p-2">
                      <i class="ri-plane-line"></i>
                    </div>
                    <div className="">
                      <h1 className="font-bold text-lg">{item.flightName}</h1>
                      <span className="text-yellow-300 flex gap-2">
                        <i class="ri-star-fill"></i>
                        <p className="text-black"> {item.rating}</p>
                      </span>
                    </div>
                  </div>

                  <table className="w-full my-2">
                    <tbody className="">
                      <tr className="text-sm">
                        <td className="text-gray-700 text-start">Departure</td>
                        <td className="text-gray-700 text-center">Duration</td>
                        <td className="text-gray-700 text-end">Arrival</td>
                      </tr>

                      <tr className="font-bold">
                        <td className="text-start">{item.departureTime}</td>
                        <td className="text-center">{item.duration}</td>
                        <td className="text-end">{item.arrivalTime}</td>
                      </tr>

                      <tr className="text-sm">
                        <td className="text-gray-700 text-start">
                          {item.departureCity}
                        </td>
                        <td className="text-gray-700 text-center">Non-Stop</td>
                        <td className="text-gray-700 text-end">
                          {item.arrivalCity}
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <hr className="text-gray-200" />

                  <div className="flex justify-between my-4">
                    <div>
                      <p className="text-sm">Price per Person</p>
                      <p className="font-bold text-2xl">&#8377; {item.price}</p>
                    </div>
                    <button
                      className="bg-black p-2 text-white rounded-lg"
                      onClick={() => handleSearch(item.flightName)}
                    >
                      Book Now <i class="ri-arrow-right-line"></i>
                    </button>
                  </div>
                </div>
              ))}

            {/* hotel */}

            {state?.type === "hotel" &&
              (!isCityAvailable ? (
                <div>
                  <p className="text-2xl font-bold">
                    0 Hotels Available in this destination
                  </p>
                </div>
              ) : (
                hotelDetails.map((item) => (
                  <div>
                    <h1 className="text-2xl font-bold ms-5 pt-4">
                      1 Hotel Available
                    </h1>
                    <div className="bg-white rounded-md m-5 p-4">
                      <div className="flex gap-2 items-center">
                        <div className="bg-blue-100 rounded-lg p-2">
                          <i class="ri-hotel-line"></i>
                        </div>
                        <div className="">
                          <h1 className="text-sm">{item.destination}</h1>
                          <h1 className="font-bold text-lg">
                            {item.hotelName}
                          </h1>
                          <span className="text-yellow-300 flex gap-2">
                            <i class="ri-star-fill"></i>
                            <p className="text-black"> {item.rating}</p>
                          </span>
                        </div>
                      </div>

                      <table className="w-full my-2">
                        <tbody className="">
                          <tr className="text-sm">
                            <td className="text-gray-700 text-start">
                              CheckIn
                            </td>
                            <td className="text-gray-700 text-center">Night</td>
                            <td className="text-gray-700 text-center">Room</td>
                            <td className="text-gray-700 text-end">Adult</td>
                            <td className="text-gray-700 text-end">Child</td>
                            <td className="text-gray-700 text-end">CheckOut</td>
                          </tr>

                          <tr className="font-bold">
                            <td className="text-start">{item.checkin}</td>
                            <td className="text-center">{item.night}</td>
                            <td className="text-center">{item.room}</td>
                            <td className="text-end">{item.adult}</td>
                            <td className="text-end">{item.child}</td>
                            <td className="text-end">{item.checkout}</td>
                          </tr>
                        </tbody>
                      </table>

                      <hr className="text-gray-200" />

                      <div className="flex justify-between my-4">
                        <div>
                          <p className="text-sm">Price per Room</p>
                          <p className="font-bold text-2xl">
                            &#8377; {item.price}
                          </p>
                        </div>
                        <button
                          className="bg-black p-2 text-white rounded-lg"
                          onClick={() => handleSearch(item.hotelName)}
                        >
                          Book Now <i class="ri-arrow-right-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ))}

            {/* bus */}

            {state?.type === "bus" &&
              busDetails.map((item) => (
                <div className="bg-white rounded-md m-5 p-4">
                  <div className="flex gap-2 items-center">
                    <div className="bg-blue-100 rounded-lg p-2">
                      <i class="ri-bus-line"></i>
                    </div>
                    <div className="">
                      <h1 className="font-bold text-lg">{item.busName}</h1>
                      <span className="text-yellow-300 flex gap-2">
                        <i class="ri-star-fill"></i>
                        <p className="text-black"> {item.busrating}</p>
                      </span>
                    </div>
                  </div>

                  <table className="w-full my-2">
                    <tbody className="">
                      <tr className="text-sm">
                        <td className="text-gray-700 text-start">Departure</td>
                        <td className="text-gray-700 text-center">Duration</td>
                        <td className="text-gray-700 text-end">Arrival</td>
                      </tr>

                      <tr className="font-bold">
                        <td className="text-start">{item.busdepartureTime}</td>
                        <td className="text-center">{item.busduration}</td>
                        <td className="text-end">{item.busarrivalTime}</td>
                      </tr>

                      <tr className="text-sm">
                        <td className="text-gray-700 text-start">
                          {item.busdepartureCity}
                        </td>
                        <td className="text-gray-700 text-center">
                          {item.busstops}
                        </td>
                        <td className="text-gray-700 text-end">
                          {item.busarrivalCity}
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <hr className="text-gray-200" />

                  <div className="flex justify-between my-4">
                    <div>
                      <p className="text-sm">Price per Person</p>
                      <p className="font-bold text-2xl">
                        &#8377; {item.busprice}
                      </p>
                    </div>
                    <button
                      className="bg-black p-2 text-white rounded-lg"
                      onClick={() => handleSearch(item.busName)}
                    >
                      Book Now <i class="ri-arrow-right-line"></i>
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {/* right jurney box */}
          <div className="bg-white shadow-2xl p-4 m-5 rounded-2xl basis-1/3 h-full">
            <h1 className="text-2xl font-bold">Journey Details</h1>
            <table className="w-full ">
              <tbody>
                <tr>
                  <td className="text-gray-700">From</td>
                  <td className="text-end font-semibold">Chennai</td>
                </tr>
                <tr>
                  <td className="text-gray-700">To</td>
                  <td className="text-end font-semibold">Bangalore</td>
                </tr>
                <tr>
                  <td className="text-gray-700">Data</td>
                  <td className="text-end font-semibold">25/11/2025</td>
                </tr>
                <tr>
                  <td className="text-gray-700">Passengers</td>
                  <td className="text-end font-semibold">1</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default AvailableBooking;
