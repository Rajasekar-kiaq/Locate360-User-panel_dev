import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const BusAvailable = () => {

  const navigate = useNavigate()

  const handleSearch=(busName)=>{
    navigate("BusPassengerDetails",{
      state:{
        busName,
      },
    })
  }

  const {state}=useLocation();
  const flightDetails = [
    {
      busName: "BRL Travels",
      rating: "4.2",
      departureTime: "08:00 pm",
      departureCity: state?.from,
      duration: "12h",
      arrivalTime: "08:00 AM",
      arrivalCity: state?.to,
      stops:"2 Stops",
      price: "1200",
    },
    {
      busName: "Volvo AC Sleeper",
      rating: "4.6",
      departureTime: "10:00 pM",
      departureCity: state?.from,
      duration: "12h",
      arrivalTime: "10:00 AM",
      arrivalCity: state?.to,
      stops:"1 stop",
      price: "1500",
    },
  ];

  return (
    <>
      <div className="bg-gray-100 pb-5 rounded-lg">
        <h1 className="text-2xl font-bold ms-5 pt-4">2 Bus Available</h1>

        <div className="flex">
          <div className="basis-2/3">
            {flightDetails.map((item, index) => (
              <div className="bg-white rounded-md m-5 p-4">
                <div className="flex gap-2 items-center">
                  <div className="bg-blue-100 rounded-lg p-2">
                    <i class="ri-bus-line"></i>
                  </div>
                  <div className="">
                    <h1 className="font-bold text-lg">{item.busName}</h1>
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
                      <td className="text-gray-700 text-center">{item.stops}</td>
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
                  <button className="bg-black p-2 text-white rounded-lg" onClick={()=>handleSearch(item.busName)}>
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

export default BusAvailable;
