import React from 'react'
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { CiBookmark } from "react-icons/ci";
import { MdGridOn } from "react-icons/md";
import { IoIosList } from "react-icons/io";


function SavedBusiness() {
  return (
    <div>
    <div className='bg-linear-to-tr min-h-screen from-pink-100 to-green-100'>
      <div className='w-[80%] mx-auto pt-5'>
        <div className='flex items-center gap-2'>
            <span className='bg-orange-500 text-white p-2 font-bold rounded-full'><CiBookmark /></span>
            <h2 className='text-2xl font-bold'>Saved Businesses</h2>
        </div>
        <div>
            <p>Manage and analyze your 0 saved
                <span className='block'>businesses</span>
            </p>
           
        </div>
        <div className='flex items-center gap-5 mt-3'>
            <button className='flex items-center p-3 gap-1 bg-white shadow-lg rounded-r-xl'>
                <span><MdGridOn /></span>
                <span>Grid View</span>
            </button>
            <button className='bg-orange-600 p-3 shadow-lg  flex items-center rounded-lg text-white'>
                <span><IoIosList /></span>
                <span>List View</span>
            </button>
        </div>
        <div>
            <div className='flex gap-2 mt-5 '>
                <div className='flex items-center flex-2  border border-gray-200 rounded-lg'>
                   <span className='pl-3'> <CiSearch/></span>
                <input type="text" name="" placeholder='Search businesses,categories,locations...'
                className='  p-2 w-full  '
                />
                </div>
             <input type="text flex-1" className=' border border-gray-200 p-2 rounded-lg '/>
            <input type="text flex-1" className=' border border-gray-200 p-2 rounded-lg ' />
         </div>  
        </div> 
        <div className='flex items-center justify-center mt-25 text-gray-300'>
        <div className='flex flex-col'>
            <span className='text-4xl flex justify-center mb-3 '><FaRegHeart /></span>
            <p className='text-xl text-center'>No businesses found</p>
            <p className='text-sm text-center'>Try adjusting your filters or search</p>
        </div>
      </div>
      </div>
      
    </div>
    </div>
  )
}

export default SavedBusiness
