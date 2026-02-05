import React from 'react'
import { useNavigate } from 'react-router-dom'
import bg from '@assets/bus_booking/fbh_booking_bg.JPG'

const TravelTicketBooking = () => {
    const navigate =useNavigate();
  return (
    <>
    <div className='lg:h-100 md:h-70 mx-5 bg-center relative' 
          style={{backgroundImage: `url(${bg})`}}>
      <div className='w-full absolute'>
        <div className='text-center mt-10'>
          <p className='lg:text-5xl font-bold my-2 md:text-4xl'>Hello! Welcome My Booking Page</p>
          <p className='lg:text-5xl font-bold my-2 md:text-4xl'>Please Select your Booking Website!!</p>
        </div>

          <div className="m-15 flex gap-5 justify-center text-center items-center">
            <button className="p-2 text-white text-xl bg-linear-to-r from-blue-600 to-gray-300 rounded-xl shadow-xl border border-black px-5 hover:to-gray-400 font-semibold" onClick={()=>navigate("/FlightTicketInfo")}>
              <i class="ri-flight-takeoff-fill"></i> Flight
            </button>
            <button className="p-2 text-white text-xl bg-linear-to-r from-blue-600 to-gray-300 rounded-xl shadow-xl border border-black px-5 hover:to-gray-400 font-semibold" onClick={()=>navigate("/HotelInfo")}>
              <i class="ri-hotel-line"></i> Hotel
            </button>
            <button className="p-2 text-white text-xl bg-linear-to-r from-blue-600 to-gray-300 rounded-xl shadow-xl border border-black px-5 hover:to-gray-400 font-semibold" onClick={()=>navigate("/BusBookingInfo")}>
              <i class="ri-bus-line"></i> Bus
            </button>
          </div>

          <div>
            flight
          </div>

      </div>
    </div>
    </>
  )
}

export default TravelTicketBooking
