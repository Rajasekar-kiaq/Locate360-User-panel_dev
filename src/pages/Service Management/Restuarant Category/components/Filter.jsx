import { CiFilter } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa";
import { GoVerified } from "react-icons/go";

function Filters(){
    return(
        <>
        <div className=" mt-4 p-4 shadow-lg rounded-2xl bg-white w-full">
            <div className=" ml-5 flex gap-2 items-center">
                <span className="font-bold  text-2xl"><CiFilter /></span>

                <h1 className=" font-bold text-2xl">Filters</h1>
                <button className="px-3 py-2 rounded bg-white ml-20 font-bold cursor-pointer">Clear All</button>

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

        <div className="mt-3 ml-4 p-4 w-[30%] mx-auto rounded-2xl shadow-lg bg-gray-100">
            <div className="flex relative">
                <span>⭐</span>
                <p className="ml-5 text-l font-bold absolute left-5">4.5 <br/>
                     +</p>

            </div>
        </div>

        <div className="mt-3 ml-4 p-4 w-[30%] mx-auto rounded-2xl shadow-lg bg-gray-100">
            <div className="flex relative">
                <span>⭐</span>
                <p className="ml-5 text-l font-bold absolute left-5">4 <br/>+</p>

            </div>
        </div>

        <div className="mt-3 ml-4 p-4 w-[30%] mx-auto rounded-2xl shadow-lg bg-gray-100">
            <div className="flex relative">
                <span >⭐</span>
                <p className="ml-5 text-l font-bold absolute left-5 ">3.5  <br/> +</p>

            </div>
        </div>

        <div className="mt-3 ml-4 p-4 w-[30%] mx-auto rounded-2xl shadow-lg bg-gray-100">
            <div className="flex relative">
                <span className="">⭐</span>
                <p className="ml-5 text-l font-bold absolute left-5 ">3  <br/> +</p>

            </div>
        </div>


        <h2 className="mt-20 ml-5 font-bold">Price Range</h2>
        <div className="mt-3 ml-5">

        <button className="rounded-2xl border-1 w-30 p-2 border-gray-300 cursor-pointer " >$</button>
        <button className=" ml-7 rounded-2xl border-1 w-30 p-2 border-gray-300 cursor-pointer " >$$</button>

        </div>

        <div className="mt-3 ml-5">

        <button className="rounded-2xl border-1  p-2  w-30 cursor-pointer border-gray-300" >$$$</button>
        <button className=" ml-7 rounded-2xl border-1 w-30 p-2 border-gray-300 cursor-pointer" >$$$$</button>

        </div>


        <div className="mt-20 ml-5 flex items-center">
            <span className="text-green-600 "><FaRegClock/></span>
            <h1 className=" ml-3  text-l font-bold">Open Now</h1>
        </div>

        <div className="mt-4 ml-5 flex items-center">

           <span className="text-blue-700"><GoVerified /></span>
            <h1 className=" ml-3 text-l font-bold">Verified Only</h1>
        </div>

        </div>
        
        </>
    )
}

export default Filters;