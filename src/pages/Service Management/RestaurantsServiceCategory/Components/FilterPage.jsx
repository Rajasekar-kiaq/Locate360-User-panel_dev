import { useEffect, useState } from "react";
import { CiFilter } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa";
import { GoVerified } from "react-icons/go";



const FilterPage=({setClicked,clicked,setFilterRating,setFilterPrice})=>{ 
    
const handleCategory = (value) => {
  setClicked(prev => (prev === value ? "" : value));
};
const handleCancel=()=>{
    //  setClicked('')
    setFilterPrice('')
    setFilterRating('')
}

const Ratings=[
    {
    rating:"4.5",
},
    {
    rating:"4",
},
    {
    rating:"3.5",
},
    {
    rating:"3",
}]
 const Categories=[
      {name:"Restraurants",result:"15420"},
      {name:"Hotels",result:"8932"},
      {name:"HomeServices", result:"12341"},
      {name:"Contractors",result:"7854"},
      {name:"AutoServices",result:"9821"},
      {name:"Beauty & Spa",result:"11234"}
 ]
    return(
        <>
        <div className=" mt-4 p-4 shadow-lg rounded-2xl bg-white w-full">
            <div className=" ml-5 flex gap-2">
               <span className="flex items-center text-2xl -mt-1 "> <CiFilter/></span>

                <h1 className=" font-bold text-2xl">Filters</h1>
                <button onClick={handleCancel} 
                className="px-3 py-2 rounded bg-white ml-20 cursor-pointer font-semibold">Clear All</button>

            </div>
            <h2 className="mt-4 ml-3 font-bold">Categories</h2>
            <div className="mt-2 ">

                {Categories.map((item,index)=>{
                    return(
                     <form key={index} > 
                     <div className="flex items-center justify-between p-3 "  onClick={()=>handleCategory(item.name)}>
                       <div className="flex  items-center  gap-3">
                         <input className="size-5" name={item.name} type="radio" onChange={()=>console.log("clicked")} checked={clicked===item.name}  /> 
                        <label htmlFor={item.name} className="ml-4 ">{item.name}</label> 
                       </div>
                        <p className="ml-20">{item.result}</p>
                      </div>

                   </form>
                    )
                     
                })
               
                }
            </div>


        <h2 className="mt-20 ml-5 font-bold">Minimum Rating</h2>

       {Ratings.map((items,index)=>{
        return(
         <div key={index} className="mt-3 ml-4 p-4 w-[90%] mx-auto rounded-2xl shadow-lg bg-gray-50" onClick={()=>setFilterRating(items.rating)}>
            <button className="flex relative font-bold"  >
                <span>⭐</span>
                <span className="ml-5 text-l">{items.rating} <span className="absolute left-10 top-5">+</span></span>

            </button>
        </div>
        )
       })
       }


  <h2 className="mt-20 ml-5 font-bold">Price Range</h2>
        <div className="mt-3 ml-5">

        <button onClick={()=>setFilterPrice("$")} className="rounded-2xl border border-gray-200  w-30 py-1 cursor-pointer font-bold " >$</button>
        <button onClick={()=>setFilterPrice("$$")} className=" ml-7 rounded-2xl border border-gray-200  w-30 py-1 cursor-pointer font-bold " >$$</button>

        </div>

        <div className="mt-3 ml-5">

        <button onClick={()=>setFilterPrice("$$$")} className="rounded-2xl border border-gray-200 w-30 py-1  cursor-pointer font-bold" >$$$</button>
        <button onClick={()=>setFilterPrice("$$$$")} className=" ml-7 rounded-2xl border border-gray-200 w-30 py-1 cursor-pointer font-bold" >$$$$</button>

        </div>


        <div className="mt-20 ml-5 flex items-center">
            <span className="text-green-500"><FaRegClock/></span>
            <h1 className=" ml-3  text-l font-bold">Open Now</h1>
        </div>

        <div className="mt-4 ml-5 flex items-center">

            
            <span className="text-blue-600"><GoVerified /></span>
            <h1 className=" ml-3 text-l font-bold">Verified Only</h1>
        </div>

        </div>
        
        </>
    )
}

export default FilterPage;