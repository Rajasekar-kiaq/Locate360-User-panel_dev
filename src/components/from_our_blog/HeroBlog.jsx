import React from 'react'
import Img2 from '@/assets/from_our_blog/books.jpg';
import { CiCalendarDate } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";

const HeroBlog = () => {
  return (
    <div>
        <div className='lg:h-100 md:h-50  text-white/70  bg-cover ' style={{backgroundImage:`url(${Img2})`}}>
          <div className='lg:p-5 md:p-5 p-5 lg:pt-70 md:pt-20'>
            <p className='text-3xl font-bold text-white/80 py-4'>Top 10 Restaurants You Must Try This Winter</p>
            <div className='flex items-center gap-2'>
            <p className='bg-gray-300  w-8 h-8 rounded-3xl text-xl font-bold flex items-center justify-center'>S</p>
            <p className='text-md'>Sarah Johnson </p>
            <CiCalendarDate className='mt-1' />
            <p>Dec 15,2024</p>
            <IoMdTime className='mt-1' />
            <p>5min read</p>
            </div>
          </div>           
        </div>
    </div>
  )
}

export default HeroBlog