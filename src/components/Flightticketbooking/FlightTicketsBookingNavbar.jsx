import React from 'react'
import { MdFlightTakeoff } from "react-icons/md";
import { LuHotel } from "react-icons/lu";
import { TbBus } from "react-icons/tb";

const FlightTicketsBookingNavbar = () => {
  return (
    <div>
      <nav className='flex gap-6 mt-3 shadow-2xl pb-3 md:px-10 px-2'>
        <div className='flex gap-1 bg-black text-white p-2'>
          <MdFlightTakeoff className='mt-1' />
          <p className='font-semibold'>Flight</p>
          </div>

          <div className='flex gap-1 p-2 '>
            <LuHotel className='mt-1' />
          <p className='font-semibold'>Hotel</p>
          </div>

          <div className='flex gap-1 p-2'>
          <TbBus className='mt-1.5' />
          <p className='font-semibold'>Bus</p>
          </div>
      </nav>
    </div>
  )
}

export default FlightTicketsBookingNavbar