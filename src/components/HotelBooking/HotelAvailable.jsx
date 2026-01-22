import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const HotelAvailable = () => {

  const navigate = useNavigate()

  const handleSearch=(hotelName)=>{
    navigate("BookingDetails",{
      state:{
        hotelName,
      },
    })
  }
  const location = useLocation();
  const state=location.state;

  const city =["chennai", "mumbai", "madurai" , "delhi" , "kerala"]
  const hotelDetails = [
    {
      destination: state?.destination,
      hotelName:"Tahje",
      rating: "4.5",
      checkin: state?.checkin,
      checkout: state?.checkout,
      night:state?.night,
      room:state?.room,
      adult:state?.adult,
      child:state?.child,
      price: "3500",
    }
  ];

  const isCityAvailable = state?.destination && city.includes(state.destination.toLowerCase())

  return (
    <>
      <div className="bg-gray-100 pb-5 rounded-lg">
        <div className="flex">
          <div className="basis-2/3">
          {!isCityAvailable ? (
            <div>
              <p className="text-2xl font-bold">0 Hotels Available in this destination</p>
            </div>
          ) : (
            hotelDetails.map((item) => (
              <div>
                <h1 className="text-2xl font-bold ms-5 pt-4">1 Hotel Available</h1>
                <div className="bg-white rounded-md m-5 p-4">
                  <div className="flex gap-2 items-center">
                    <div className="bg-blue-100 rounded-lg p-2">
                      <i class="ri-hotel-line"></i>
                    </div>
                    <div className="">
                      <h1 className="text-sm">{item.destination}</h1>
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
                      <p className="font-bold text-2xl">&#8377; {item.price}</p>
                    </div>
                    <button className="bg-black p-2 text-white rounded-lg" onClick={()=>handleSearch(item.hotelName)}>
                      Book Now <i class="ri-arrow-right-line"></i>
                    </button>
                  </div>
                 </div>
              </div>
            ))

          )}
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

export default HotelAvailable;
