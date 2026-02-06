import React from 'react'
import { CiCalendarDate } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";
import { useLocation } from 'react-router-dom';

const HeroBlog = () => {



  const { state } = useLocation();

  const {id, image, title,  description, author,  date, views} = state

  return (
    <div>
        <div className='lg:h-123 md:h-50 bg-cover bg-bottom' style={{backgroundImage:`url(${image})`}}>
          <div className='px-6 max-w-7xl mx-auto lg:pt-70 md:pt-20'>
            <p className='text-5xl font-bold py-4 '>{title}</p>
            <div className='flex items-center gap-2'>
            <p className='bg-gray-400 w-8 h-8 rounded-3xl text-xl font-bold flex items-center justify-center'>S</p>
            <p className='text-md font-medium'>{author}</p>
            <CiCalendarDate className='my-uto' size={18} />
            <p className='text-md font-medium'>{date}</p>
            <IoMdTime className='my-auto' size={18} />
            <p className='text-md font-medium'>5min read</p>
            </div>
          </div>           
        </div>
    </div>
  )
}

export default HeroBlog