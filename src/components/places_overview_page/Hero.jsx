import React from 'react'

const Hero = () => {
  return (
    <div className='bg-green-400 justify-items-center pb-2 px-10'>
        <div>
            <button className='bg-green-100 rounded-md px-2 mt-3 md:mt-20 mb-3 p-2'>Discover india</button>
        </div>
        <div className='md:text-5xl text-white text-2xl font-bold md:my-3'>Explore Top Tourist Places</div>
        <div className='text-white pb-3 p-2'>Discover nearby and popular tourist destinations across India</div>
        <div><input type="text" placeholder='Search for places, cites..' className='md:w-md p-2 mb-4  border border-none rounded-2xl bg-white' /></div>
    </div>
  )
}

export default Hero