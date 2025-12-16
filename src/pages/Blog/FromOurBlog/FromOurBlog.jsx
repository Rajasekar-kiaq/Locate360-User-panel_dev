import React from 'react';
import Img1 from '@/assets/FromOurBlog/restaurant.jpeg';

const FromOurBlog = () => {
  return (
    <>
    <div className='p-10'>
        <div className='flex justify-between'>
        <div>
            <button className='bg-blue-200 text-blue-700 font-semibold px-2 rounded-md'>Latest Articles</button>
            <p className='text-3xl font-bold'>From Our Blog</p>
            <p className='text-gray-500'>Tips, guides, and insights for better living</p>
        </div>
        <div>
            <button className='border border-gray-500 rounded-xl px-2 font-semibold'>Read more</button>
        </div>
    </div> 

    <div className='grid grid-cols-3 gap-3 py-5'>
        <div className='rounded-xl shadow-xl'>
        <img src={Img1} className='rounded-t-xl h-50 w-full' />
        <p className='text-2xl font-bold p-2'>Top 10 Restaurants You Must Try This Winter</p>
        <p className='text-gray-500 px-2 py-1 text-sm'>Discover the coziest dining spots perfect for the winter season with our curated list of top-rated restaurants.</p>
        <div className='flex justify-between text-gray-500 p-2'>
        <p>Sarah Johnson Dec 15, 2024</p>
        <p>1234</p>
        </div>
    </div>

    <div className='rounded-xl shadow-xl'>
        <img src={Img1} className='rounded-t-xl h-50 w-full' />
        <p className='text-2xl font-bold p-2'>Complete Guide to Home Renovation in 2024</p>
        <p className='text-gray-500 px-2 py-1 text-sm'>Everything you need to know about planning and executing your dream home renovation project.</p>
        <div className='flex justify-between text-gray-500 p-2'>
        <p>Mike Anderson Dec 12, 2024</p>
        <p>2156</p>
        </div>
    </div>

    <div className='rounded-xl shadow-xl'>
        <img src={Img1} className='rounded-t-xl h-50 w-full' />
        <p className='text-2xl font-bold p-2'>Best Spa Treatments for Stress Relief</p>
        <p className='text-gray-500 px-2 py-1 text-sm'>Unwind and rejuvenate with these top spa treatments recommended by wellness experts.</p>
        <div className='flex justify-between text-gray-500 p-2'>
        <p>Sarah Johnson Dec 15, 2024</p>
        <p>1234</p>
        </div>
    </div>
    </div>
       
    </div>
    </>
  )
}

export default FromOurBlog