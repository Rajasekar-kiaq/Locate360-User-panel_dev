import React, { useState } from "react";
import { TfiTicket } from "react-icons/tfi";
import { FaLessThan } from "react-icons/fa6";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { PiGreaterThan } from "react-icons/pi";
import Home from "@pages/Bookings/Movie/SelectShowPage/Components/Home";
import SelectTheater from "./Components/SelectTheater";

const SelectShowPage = () =>{
  
    return (
        <div> 
            {/* Navbar */}
            <div className=" flex flex-row justify-between"> 
                 <div className = "flex flex-row justify-between " > 
                       <div className=" px-2 hover:bg-blue-100 rounded-lg"> <FaLessThan className=" display : inline-block"/>
                       <div onClick ={()=> navigate("/")}className=" px-2 display : inline-block ">  Back </div> 
                       </div>
                       <div> 
                        <PiBuildingApartmentFill className="display : inline-block w-8 h-8 bg-gray-600 shadow p-2 text-white rounded-lg"/>
                        <div className=" display : inline-block px-2 font-semibold text-lg ">locate360</div></div>
                 </div>
                <div className=" bg-red-500 px-1 rounded-xl  text-white">
                    <TfiTicket className="display : inline-block "/>
                    <div className=" display: inline-block p-1 ">The Quantum Paradox </div>
                </div>
             </div> 


        <div>
               
               {/* Home compo added */}
               
              <div className=" w-full "> <Home /> </div> 

             <div className=" flex flex-row justify-center gap-12 mt-6 mb-4"> 
                 <div >
                   <div className=" display : inline-block px-2  bg-gray-500 rounded-xl mr-2 text-white"> 1 </div>
                   <button className=" display : inline-block mr-3 font:black hover:scale-105"> Select Show </button>
                   <PiGreaterThan className=" display : inline-block text-gray-500 " />
                 </div>
                 <div>
                   <div className=" display : inline-block px-2 bg-gray-300 rounded-xl mr-2 "> 2 </div>
                   <button className=" display : inline-block mr-3 hover:scale-105 "> Select Seats </button>
                   <PiGreaterThan className=" display : inline-block text-gray-500 " />
                 </div>
                 <div>
                   <div className=" display : inline-block px-2  bg-gray-300 rounded-xl mr-2"> 3 </div>
                   <button className=" display : inline-block mr-3 hover:scale-105 "> Food & Drinks </button>
                   <PiGreaterThan className=" display : inline-block text-gray-500 " />

                 </div>
                 <div>
                   <div className=" display : inline-block px-2 bg-gray-300 rounded-xl mr-2 "> 4 </div>
                   <button className=" display : inline-block mr-3 hover:scale-105 "> Payment </button>

                 </div>
             </div>
           </div>
             <div className=" ml-12 mr-12">
              <SelectTheater />
             </div>
           </div>
        

)
}

export default SelectShowPage;