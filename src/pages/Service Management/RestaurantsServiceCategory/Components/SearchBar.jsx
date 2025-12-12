import React from 'react'
import { FaSearch } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
function SearchBar() {
  return (
    <div className='w-full mx-auto mt-10 n bg-white'>
     <div className='w-[95%] mx-auto flex flex-col gap-5'>
       <div className='flex-1 mt-5 w-full relative '>
                <span className='left-3 top-3  absolute text-gray-400'><FaSearch /></span>
            <span >
                <input className=' outline-0 w-full p-2 px-13 text-gray-500 bg-white border shadow-2xl border-gray-100 rounded-xl ' type="text" name="" id="" placeholder='What are you looking for?' />
            </span>
       </div>
       <div className='flex-1 w-full relative '>
                <span className='left-3 top-3 absolute text-lg text-gray-400'><IoLocationOutline/></span>
                <span>
                    <input className=' outline-0 w-full p-2 px-13 items-center text-gray-500 bg-white border shadow-2xl border-gray-100 rounded-xl ' type="text" placeholder='Location' />
                </span>
       </div>  
     <button className='w-full flex justify-around text-white opacity-60 p-3 mb-2 bg-gradient-to-r from-black via-black/55  to-gray-100 text-center border shadow-2xl border-gray-100 rounded-xl '>
     <FaSearch />
     </button>
     </div>
     <div>
    
     </div>
     
    </div>
  )
}

export default SearchBar
