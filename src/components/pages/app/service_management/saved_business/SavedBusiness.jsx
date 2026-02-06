import React, { useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { CiBookmark } from "react-icons/ci";
import { MdGridOn } from "react-icons/md";
import { IoIosList } from "react-icons/io";


const SavedBusiness=()=> {
  const [buttonClicked,setButtonClicked]=useState()
  const [allInput,setAllInput]=useState()
  const [allSearch,setAllSearch]=useState({allInput:""})
  const data=[{
    
  }]

  const handleSearch=()=>{
    setAllSearch(allInput)
    console.log(allInput)
  }
  const filteredSearchData= data.filter(item => {
    if(allSearch.allInput){
      const SearchValue = allSearch.allInput.toLowerCase();
    }
  
  })
  return (
    <div>
    <div className='bg-linear-to-tr min-h-screen -mt-5 from-pink-100 to-green-100'>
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
            <button onClick={()=>setButtonClicked("GridView")} className={` ${buttonClicked==="GridView"?"bg-orange-600 text-white":"bg-white"} cursor-pointer flex items-center p-3 gap-1 shadow-lg rounded-r-xl`}>
                <span><MdGridOn /></span>
                <span>Grid View</span>
            </button>
            <button onClick={()=>setButtonClicked("ListView")} className={` ${buttonClicked==="ListView"?"bg-orange-600 text-white":"bg-white"} cursor-pointer  p-3 shadow-lg  flex items-center rounded-lg `}>
                <span><IoIosList /></span>
                <span>List View</span>
            </button>
        </div>
        <div>
            <div className='flex gap-2 mt-5 '>
                <div className='flex items-center flex-3  border border-gray-200 rounded-lg'>
                   <span className='pl-3'> <CiSearch/></span>
                <input type="text" name="" onChange={(e)=>setAllInput(e.target.value)} placeholder='Search businesses,categories,locations...'
                className='  p-2 w-full outline-0  '
                />
                </div>
                <input type="text " className=' border flex-1 border-gray-200 p-2 rounded-lg ' />
             <button type="text " className=' border flex-1 border-gray-200 p-2 rounded-lg ' onClick={handleSearch}><CiSearch/></button>
            {/* <input type="text flex-1" className=' border border-gray-200 p-2 rounded-lg ' /> */}
         </div>  
        </div> 
        <div className='flex items-center justify-center mt-25 text-gray-300'>
        {(filteredSearchData.length >0)? (
          filteredSearchData.map(()=>{
            return(
              <>
              <div>data</div>
              </>
            )
          })
        ):(
          <div className='flex flex-col'>
            <span className='text-4xl flex justify-center mb-3 '><FaRegHeart /></span>
            <p className='text-xl text-center'>No businesses found</p>
            <p className='text-sm text-center'>Try adjusting your filters or search</p>
        </div>
        )
        }
      </div>
      </div>
      
    </div>
    </div>
  )
}

export default SavedBusiness
