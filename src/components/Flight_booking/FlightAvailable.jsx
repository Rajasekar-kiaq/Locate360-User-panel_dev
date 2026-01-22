import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const FlightAvailable = () => {

  const navigate = useNavigate()

  const handleSearch=(flightName)=>{
    navigate("passengerdetails",{
      state:{
        flightName,
      },
    })
  }

  const {state}=useLocation();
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

  return (
    <>
      <div className="bg-gray-100 pb-5 rounded-lg">
        <h1 className="text-2xl font-bold ms-5 pt-4">2 Flight Available</h1>

        <div className="flex">
          <div className="basis-2/3">
            {flightDetails.map((item, index) => (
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
                  <button className="bg-black p-2 text-white rounded-lg" onClick={()=>handleSearch(item.flightName)}>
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

export default FlightAvailable;
