import { CiFilter } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa";
import { GoVerified } from "react-icons/go";



function FilterPage(){
    return(
        <>
        <div className=" mt-4 p-4 shadow-lg rounded-2xl bg-white w-full">
            <div className=" ml-5 flex gap-2">
               <span className="flex items-center text-2xl -mt-1 "> <CiFilter/></span>

                <h1 className=" font-bold text-2xl">Filters</h1>
                <button className="px-3 py-2 rounded bg-white ml-20 cursor-pointer font-semibold">Clear All</button>

            </div>
            <h2 className="mt-4 ml-5 font-bold">Categories</h2>
            <div className="mt-4 ml-5">

                <form action=""> 
                    <div className="flex">
                      <input className="size-5  " type="radio" /> 
                     <label htmlFor="" className="ml-4 ">Restraurants</label> 
                     <p className="ml-20">15420</p>
                    </div>

                    <div className="flex mt-5">
                      <input className="size-5  " type="radio" /> 
                     <label htmlFor="" className="ml-4 ">Hotels</label> 
                     <p className="ml-32">8932</p>
                    </div>

                    <div className="flex mt-5">
                      <input className="size-5  " type="radio" /> 
                     <label htmlFor="" className="ml-4 ">Home Service</label> 
                     <p className="ml-17">12341</p>
                    </div>

                    <div className="flex mt-5">
                      <input className="size-5  " type="radio" /> 
                     <label htmlFor="" className="ml-4 ">Contractors</label> 
                     <p className="ml-23">7854</p>
                    </div>

                    <div className="flex mt-5">
                      <input className="size-5  " type="radio" /> 
                     <label htmlFor="" className="ml-4 ">Auto Services</label> 
                     <p className="ml-20">9821</p>
                    </div>

                    <div className="flex mt-5">
                      <input className="size-5  " type="radio" /> 
                     <label htmlFor="" className="ml-4 ">Beauty & Spa</label> 
                     <p className="ml-18">11234</p>
                    </div>

                </form>
            </div>


        <h2 className="mt-20 ml-5 font-bold">Minimum Rating</h2>

        <div className="mt-3 ml-4 p-4 w-[90%] mx-auto rounded-2xl shadow-lg bg-gray-50">
            <div className="flex relative font-bold">
                <p>⭐</p>
                <p className="ml-5 text-l">4.5  <span className="absolute left-10 top-5">+</span></p>

            </div>
        </div>

        <div className="mt-3 ml-4 p-4 w-[90%] mx-auto rounded-2xl shadow-lg bg-gray-50">
            <div className="flex relative font-bold">
                <p>⭐</p>
                <p className="ml-5 text-l">4 <span className="absolute left-10 top-5">+</span></p>

            </div>
        </div>

        <div className="mt-3 ml-4 p-4 w-[90%] mx-auto rounded-2xl shadow-lg bg-gray-50">
            <div className="flex relative font-bold">
                <p>⭐</p>
                <p className="ml-5 text-l">3.5 <span className="absolute left-10 top-5">+</span></p>
                

            </div>
        </div>

        <div className="mt-3 ml-4 p-4 w-[90%] mx-auto rounded-2xl shadow-lg bg-gray-50">
            <div className="flex relative font-bold">
                <p>⭐</p>
                <p className="ml-5 text-l">3 <span className="absolute left-10 top-5">+</span></p>

            </div>
        </div>


        <h2 className="mt-20 ml-5 font-bold">Price Range</h2>
        <div className="mt-3 ml-5">

        <button className="rounded-2xl border border-gray-200  w-30 py-1 cursor-pointer font-bold " >$</button>
        <button className=" ml-7 rounded-2xl border border-gray-200  w-30 py-1 cursor-pointer font-bold " >$$</button>

        </div>

        <div className="mt-3 ml-5">

        <button className="rounded-2xl border border-gray-200 w-30 py-1  cursor-pointer font-bold" >$$$</button>
        <button className=" ml-7 rounded-2xl border border-gray-200 w-30 py-1 cursor-pointer font-bold" >$$$$</button>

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