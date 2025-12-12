import React from 'react'
import Img from '../../../../../public/MovieImg/Image 2025.jpeg';

const Home = () => {
  return (
    <div className='px-5 text-white bg-gradient-to-r from-violet-900 to-red-200 m-2'>
        <img src={Img} alt="" className='rounded-2xl p-2 w-32' />
        <button className='bg-violet-300 rounded-md text-sm flex'>
          Now Booking
          </button>
        <p className='md:text-5xl font-bold text-3xl m-2'>The Quantum paradox</p>
        <div className='flex gap-4 m-2'>
        <div>
            <button className='bg-violet-300 rounded-md px-2 text-sm'>Sci-Fi, Thirller</button>
        </div>
        <div>2h 30min</div>
        <div>UA</div>
        <div>2025</div>
        </div>
        <div className='p-2'>Experience the ultimate cinematic adventure with state-of-the-art sound</div>

    </div>
  )
}

export default Home;