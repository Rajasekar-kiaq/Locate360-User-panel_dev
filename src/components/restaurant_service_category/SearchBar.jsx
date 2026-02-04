import React, { useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import Pizza from '@/assets/restaurants_service_category/pizza2.jpeg'
const SearchBar=({input,setInput,location,setLocation,setSearch})=> {

 const handleSearch = (e) => {
   e.preventDefault();
  setSearch({
    input:input,
    locations:location
  })

};
  return (
    <>
    <div className=' bg-black/40 '>

    
    <div className=' w-[95%] mx-auto flex items-center shadow-t-xl rounded-lg max-sm:block max-sm:  '>

             <div className="flex  flex-1items-center  gap-2 max-sm:pt-5 ">
              <img
                src={`${Pizza}`}
                alt="logo"
                className="w-9 h-9 p-1 rounded-full bg-gray-200"
              />
              <h1 className="font-semibold text-xl text-white">Locate360</h1>
            </div>
            <div className='flex-3'>
             <div className='w-full mx-auto    p-5'>
              <div className='w-[95%] mx-auto flex items-center gap-2 '>
                <div className='flex-1/2  w-full relative  '>
                          <span className='left-3 top-3  absolute text-gray-400'><FaSearch /></span>
                      <span >
                          <input onChange={(e)=>setInput(e.target.value) }   value={input}
                          className=' outline-0 w-full p-2 px-13 text-gray-500 bg-white border shadow-2xl border-gray-100 rounded-xl ' type="text" name="" id="" placeholder='What are you looking for?' />
                      </span>
                </div>
                <div className='flex-2 w-full relative '>
                          <span className='left-3 top-3 absolute text-lg text-gray-400'><IoLocationOutline/></span>
                          <span>
                              <input onChange={(e)=>setLocation(e.target.value) }   value={location}
                              className=' outline-0 w-full p-2 px-13 items-center text-gray-500 bg-white border shadow-2xl border-gray-100 rounded-xl ' type="text" placeholder='Location' />
                          </span>
                </div>  
                <div className='flex-1 shadow-2xl'>
                    <button onClick={handleSearch}
                     className='w-full flex justify-around cursor-pointer text-white font-bold border-gray-100 opacity-60 p-3 bg-gray-700 text-center border shadow-2xl  rounded-xl '>
                  <FaSearch />
                  </button>
                </div>
              </div>
            <div>
    
     </div>
     
    </div>
            </div>
    </div>
    </div>
    </>
  )
}

export default SearchBar
