import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const AvailableBooking = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const city = ["chennai",  "coimbatore",  "madurai",  "trichy",  "salem",  "erode",  "tirunelveli",  "thoothukudi",  "vellore",  "thanjavur",
                  "karur",  "dindigul",  "nagapattinam",  "cuddalore",  "kanyakumari","bangalore",  "hyderabad",  "kochi",  "thiruvananthapuram",
                  "trivandrum",  "mumbai",  "pune",  "delhi",  "kolkata",  "chandigarh",  "ahmedabad",  "jaipur",  "indore",  "bhopal"];

  const flightDetails = [
    {
      flightName: "Indigo 6E-2345", rating: "4.5",departureTime: "06:00 AM",departureCity: state?.departure,
      duration: "2h:20m",arrivalTime: "08:30 AM",arrivalCity: state?.arrival,price: "4500",
    },
    {
      flightName: "Air India Al-865",rating: "4.3",departureTime: "09:15 AM",departureCity: state?.departure,
      duration: "2h:20m",arrivalTime: "11:45 AM",arrivalCity: state?.arrival,price: "5200",
    },
  ];
  
  const hotelDetails = [
    {
      destination: state?.arrival, hotelName: "Tahje",rating: "4.5",checkin: state?.date,
      checkout: state?.checkout, nights: state?.nights,rooms: state?.rooms,adult: state?.adult, child: state?.child,
      price: "3500",
    },
  ];
  const isCityAvailable =
    (state?.departure && city.includes(state.departure.toLowerCase())) &&
    (state?.arrival && city.includes(state.arrival.toLowerCase())) 

  const isHotelCityAvailable = (state?.arrival && city.includes(state.arrival.toLowerCase()))

  //   bus
  const busDetails = [
    {
      busName: "BRL Travels", busrating: "4.2",busdepartureTime: "08:00 PM",departure: state?.departure,
      busduration: "12h", busarrivalTime: "08:00 AM",arrival: state?.arrival, busstops: "2 Stops",
      price: "1200",
    },
    {
      busName: "Volvo AC Sleeper",busrating: "4.6",busdepartureTime: "10:00 PM", departure: state?.departure,
      busduration: "12h", busarrivalTime: "10:00 AM",arrival: state?.arrival,busstops: "1 stop",
      price: "1500",
    },
  ];

  const handleFlightSearch = (flightName,price) => {
    navigate("PassengerDetails", {
       state: { type: "flight",flightName, price,
        departure:state?.departure, arrival:state?.arrival , date:state?.date, adult:state?.adult, child:state?.child, infant:state?.infant,passengerTotal:state?.passengerTotal }
    });
  };

  const handleHotelSearch = (hotelName,price) => {
    navigate("PassengerDetails", {
      state: { type: "hotel",hotelName,price, arrival:state?.arrival, date:state?.date, checkout:state?.checkout, nights:state?.nights, rooms:state?.rooms, adult:state?.adult, child:state?.child,passengerTotal:state?.passengerTotal}
    });
  };

  const handleBusSearch = (busName, price) => {
    navigate("PassengerDetails", {
      state: { type: "bus",busName,price, departure:state?.departure, arrival:state?.arrival, date:state?.date, adult:state?.adult,passengerTotal:state?.passengerTotal }
    });
  };
  return (
    <>
      <div className="bg-gray-200 min-h-screen pb-2 ">
          <p className="font-semibold pt-5 ml-8">
              <button onClick={()=>navigate(-1)} className="border-none py-1 px-2 cursor-pointer hover:underline">
                <i class="ri-arrow-left-line"></i> Back to Booking Page
              </button>
            </p>
            {state?.type === "flight" && isCityAvailable && (<p className="ml-8 font-bold text-xl p-2 -mb-4"> {flightDetails.length} Flights Available</p>)}
            {state?.type === "bus" && isCityAvailable && (<p className="ml-8 font-bold text-xl p-2 -mb-4"> {busDetails.length} Bus Available</p>)}
        <div className="flex lg:gap-5 px-5">
          <div className="basis-2/3">
            {/* flight */}
            {state?.type === "flight" && (!isCityAvailable ? (
                <div>
                  <p className="text-2xl font-bold"> 0 Flight Available in this destination </p>
                </div>
              ) : (
              flightDetails.map((item) => (
                <>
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
                        <td className="text-gray-700 text-start capitalize">
                          {item.departureCity}
                        </td>
                        <td className="text-gray-700 text-center">Non-Stop</td>
                        <td className="text-gray-700 text-end capitalize">
                          {item.arrivalCity}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <hr className="text-gray-200" />
                  <div className="flex justify-between my-4">
                    <div> <p className="text-sm">Price per Person</p> <p className="font-bold text-2xl">&#8377; {item.price}</p> </div>
                    <button className="bg-black p-2 text-white rounded-lg cursor-pointer" onClick={() => handleFlightSearch(item.flightName, item.price)}>
                      Book Now <i class="ri-arrow-right-line"></i>
                    </button>
                  </div>
                </div>
                </>
              ))
            ))}

            {/* hotel */}

            {state?.type === "hotel" && (!isHotelCityAvailable ? (
                <div>
                  <p className="text-2xl font-bold"> 0 Hotels Available in this destination </p>
                </div>
              ) : (
                hotelDetails.map((item) => (
                  <div>
                    <h1 className="text-2xl font-bold ms-5 pt-4"> 1 Hotel Available </h1>
                    <div className="bg-white rounded-md m-5 p-4">
                      <div className="flex gap-2 items-center">
                        <div className="bg-blue-100 rounded-lg p-2">
                          <i class="ri-hotel-line"></i>
                        </div>
                        <div className="">
                          <h1 className="text-sm capitalize">{item.destination}</h1>
                          <h1 className="font-bold text-lg">{item.hotelName}</h1>
                          <span className="text-yellow-300 flex gap-2">
                            <i class="ri-star-fill"></i>
                            <p className="text-black"> {item.rating}</p>
                          </span>
                        </div>
                      </div>
                      <table className="w-full my-2">
                        <tbody className="">
                          <tr className="text-sm">
                            <td className="text-gray-700 text-start">CheckIn</td>
                            <td className="text-gray-700 text-center">Night</td>
                            <td className="text-gray-700 text-center">Room</td>
                            <td className="text-gray-700 text-end">Adult</td>
                            <td className="text-gray-700 text-end">Child</td>
                            <td className="text-gray-700 text-end">CheckOut</td>
                          </tr>
                          <tr className="font-bold">
                            <td className="text-start">{item.checkin}</td>
                            <td className="text-center">{item.nights}</td>
                            <td className="text-center">{item.rooms}</td>
                            <td className="text-end">{item.adult}</td>
                            <td className="text-end">{item.child}</td>
                            <td className="text-end">{item.checkout}</td>
                          </tr>
                        </tbody>
                      </table>
                      <hr className="text-gray-200" />
                      <div className="flex justify-between my-4">
                        <div><p className="text-sm">Price per Room</p> <p className="font-bold text-2xl">&#8377; {item.price}</p>
                        </div>
                        <button className="bg-black p-2 text-white rounded-lg cursor-pointer"onClick={() => handleHotelSearch(item.hotelName, item.price)}>
                          Book Now <i class="ri-arrow-right-line"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ))}

            {/* bus */}

              {state?.type === "bus" && (!isCityAvailable ? (
                <div>
                  <p className="text-2xl font-bold"> 0 Bus Available in this destination </p>
                </div>
              ) : (
              busDetails.map((item) => (
                <>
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
                        <td className="text-gray-700 text-start capitalize">{item.departure}</td>
                        <td className="text-gray-700 text-center">{item.busstops}</td>
                        <td className="text-gray-700 text-end capitalize">{item.arrival}</td>
                      </tr>
                    </tbody>
                  </table>
                  <hr className="text-gray-200" />
                  <div className="flex justify-between my-4">
                    <div><p className="text-sm">Price per Person</p>
                         <p className="font-bold text-2xl">&#8377; {item.price}</p>
                    </div>
                    <button className="bg-black p-2 text-white rounded-lg cursor-pointer" onClick={() => handleBusSearch(item.busName , item.price)}>
                      Book Now <i class="ri-arrow-right-line"></i>
                    </button>
                  </div>
                </div>
                </>
              ))
            ))}
          </div>

          {/* right jurney box */}
          {(
            (state?.type === "flight" && isCityAvailable) ||
            (state?.type === "bus" && isCityAvailable) ||
            (state?.type === "hotel" && isHotelCityAvailable)
          ) && (
          <div className="bg-white shadow-2xl p-4 m-5 rounded-2xl basis-1/3 h-full">
            <h1 className="text-2xl font-bold">Journey Details</h1>
            <table className="w-full ">
              <tbody>
                <tr className={`${state?.type === "hotel" ? "hidden" : "visible"}`}>
                  <td className="text-gray-700">From</td>
                  <td className="text-end font-semibold capitalize">{state?.departure}</td>
                </tr>
                <tr>
                  <td className="text-gray-700">To</td>
                  <td className="text-end font-semibold capitalize">{state?.arrival}</td>
                </tr>
                <tr>
                  <td className="text-gray-700">Data</td>
                  <td className="text-end font-semibold">{state?.date}</td>
                </tr>
                <tr>
                  <td className="text-gray-700">Passengers</td>
                  <td className="text-end font-semibold">{state?.passengerTotal}</td>
                </tr>
              </tbody>
            </table>
          </div>
          )}
        </div>
      </div>

    </>
  );
};

export default AvailableBooking;
