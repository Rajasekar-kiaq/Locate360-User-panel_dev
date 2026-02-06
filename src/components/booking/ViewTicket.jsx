import React, { useEffect, useState } from "react";
import { RiBusFill, RiFlightTakeoffFill, RiHotelFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

const ViewTicket = () => {
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [trueTicket , setTrueTicket] =useState(false);

  useEffect(() => {
  const data = localStorage.getItem("viewTicket");

  if (data) {
    setTicket(JSON.parse(data))
    setTrueTicket(true)
  } else {
    setTrueTicket(false);
  }
  }, [navigate]);

  const handleHome =()=>{
  navigate("/bookingpage");
  }
  return (
    <>
    {!trueTicket && (
      <div className="items-center text-center justify-center my-10 bg-blue-100 p-25">
        <h1 className="text-4xl font-bold my-5">Oops!!!! 😥 Sorry No Ticket Available</h1>
        <p className="text-gray-600 font-semibold">Please First book Your ticket via Below Book Ticket Button</p>
        <div className="flex justify-center gap-10 my-4">
          <button className="bg-green-500 font-semibold text-white border border-green-800 p-2 rounded-md w-30 hover:bg-green-600 cursor-pointer shadow-xl"
                  onClick={()=>navigate("/bookingpage")}>Book Ticket</button>
          <button className="bg-green-500 font-semibold text-white border border-green-800 p-2 rounded-md w-30 hover:bg-green-600 cursor-pointer shadow-xl"
                   onClick={()=>navigate("/bookingpage")}>Cancel</button>
        </div>
      </div>
    )}
    {trueTicket && ticket && (
      <div id="ticket" className="bg-white min-h-screen mx-10">
        
          <div className="gap-20 flex items-center">
            <h1 className="text-5xl font-semibold text-indigo-800 flex gap-3">
              {ticket?.flightName || ticket?.hotelName || ticket?.busName} 
            </h1>
            <p className={`${ticket?.flightName ? "visible" : "hidden"}`}>
              <RiFlightTakeoffFill className="text-gray-500  text-5xl font-semibold -ml-15"/>
            </p>
            <p className={`${ticket?.hotelName ? "visible" : "hidden"}`}>
              <RiHotelFill className="text-gray-500  text-5xl font-semibold -ml-15"/>
            </p>
            <p className={`${ticket?.busName ? "visible" : "hidden"}`}>
              <RiBusFill className="text-gray-500  text-5xl font-semibold -ml-15"/>
            </p>
            <p className="text-gray-600 ">*Date of Booking {ticket.bookingDate}</p>
          </div>

        <div className="flex gap-40 mt-5">
          <div>
            <p className="text-sm text-gray-600 font-semibold">Booking id</p>
            <p className="font-bold">{ticket.bookingId}</p>
          </div>
          <div>
           <p className="text-sm text-gray-600 font-semibold">Payment Status</p>
           <p className="font-bold bg-green-700 rounded-md px-3 py-0.5 text-white">Completed</p>
          </div>
          <div>
           <p className="text-sm text-gray-600 font-semibold">Total Ticket Price</p>
           <p className="font-bold">&#8377; {ticket.total}</p>
          </div>
        </div>

        <div className="border p-4 mt-5">
          <p className="text-sm text-gray-600 flex gap-2 items-center">
            <RiFlightTakeoffFill className="border rounded-2xl capitalize"/>Departure {ticket.departure} . {ticket?.flightName || ticket?.hotelName || ticket?.busName} . {ticket.bookingId} . {ticket.bookingDate} Check in Closes 07.40 hrs</p>
            <p className="text-sm text-gray-600 flex gap-2 items-center font-semibold mt-2">Adult - {ticket.adult} . Child - {ticket.child} . Infant - {ticket.infant}</p>
            <table className="w-full my-2">
                <tbody className="">
                  <tr className="text-md font-semibold">
                    <td className="text-gray-700 text-start">Departure</td>
                    <td className="text-gray-700 text-center font-bold">{"------>"}</td>
                    <td className="text-gray-700 text-end">Arrival</td>
                  </tr>

                  <tr className="font-bold">
                    <td className="text-start text-2xl capitalize">{ticket.departure}</td>
                    <td className="text-center">2h 12min</td>
                    <td className="text-end text-2xl capitalize">{ticket.arrival}</td>
                  </tr>
                  <tr className="font-semibold">
                    <td className="text-start">{ticket.date}</td>
                    <td className="text-center"></td>
                    <td className="text-end">{ticket.checkout}</td>
                  </tr>
                </tbody>
            </table>
        </div>

        <p className="text-xs text-gray-500">*Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quod consequuntur eos minima vero asperiores totam, mollitia veniam amet distinctio odio.</p>

        <div className="w-full mt-5">
          <p className="font-bold text-xl">Passenger Details</p>
          <div className="border mt-2 p-3">
            <p className="font-semibold text-lg capitalize">Mr {ticket.passenger}</p>
            <div className="gap-5 mt-2">
              <table className="w-[70%]">
                <tbody>
                  <tr className="font-semibold">
                    <td className="text-start">Sector</td>
                    <td className="text-center">Seat</td>
                    <td className="text-end">Service number</td>
                  </tr>
                
                  <tr>
                    <td className="text-start capitalize">{ticket.departure} to {ticket.arrival}</td>
                    <td className="text-center">10C </td>
                    <td className="text-end">{ticket?.flightName || ticket?.hotelName || ticket?.busName}</td>
                  </tr>
                </tbody>
              </table>
              
            </div>
          </div>
        </div>

        <p className="text-xs cursor-pointer text-gray-500 mt-10">Terms and Condition Apply</p>

        <button onClick={handleHome} className="bg-black text-white rounded-md py-2 px-5 hover:bg-gray-600 shadow-2xl my-3 cursor-pointer">Close</button>
      </div>
    )}
      
    </>
  );
};
export default ViewTicket;
