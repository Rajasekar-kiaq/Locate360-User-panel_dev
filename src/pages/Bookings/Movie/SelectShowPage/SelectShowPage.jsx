import React from "react";
import { TfiTicket } from "react-icons/tfi";
import { FaLessThan } from "react-icons/fa6";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { PiGreaterThan } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineTicket } from "react-icons/hi";
import { FaRegStar } from "react-icons/fa";
import Home from "@pages/Bookings/Movie/SelectShowPage/Components/Home";
import Selectdate from "@pages/Bookings/Movie/SelectShowPage/Components/SelectDate";

const SelectShowPage = () =>{
    return (
        <div> 
            {/* Navbar */}
            <div className=" flex flex-row justify-between m-4"> 
                 <div className = "flex flex-row justify-between ml-16 " > 
                       <div className=" px-2"> <FaLessThan className=" display : inline-block"/>
                       <div className=" px-2 display : inline-block">  Back </div> 
                       </div>
                       <div> 
                        <PiBuildingApartmentFill className="display : inline-block w-8 h-8 bg-gray-600 shadow p-2 text-white rounded-lg"/>
                        <div className=" display : inline-block px-2 font-semibold text-lg ">locate360</div></div>
                 </div>
                <div className=" bg-red-500 px-1 rounded-xl mr-16 text-white">
                    <TfiTicket className="display : inline-block "/>
                    <div className=" display: inline-block p-1 ">The Quantum Paradox </div>
                </div>
             </div> 


        <div className=" m-6 ">
               

               {/* Home compo added */}
               
              <div> <Home /> </div> 

             <div className=" flex flex-row justify-center gap-12 m-6 "> 
                 <div >
                   <div className=" display : inline-block px-2  bg-gray-500 rounded-xl mr-2 text-white"> 1 </div>
                   <p className=" display : inline-block mr-3 font:black "> Select Show </p>
                   <PiGreaterThan className=" display : inline-block text-gray-500 " />
                 </div>
                 <div>
                   <div className=" display : inline-block px-2 bg-gray-300 rounded-xl mr-2 "> 2 </div>
                   <p className=" display : inline-block mr-3 "> Select Seats </p>
                   <PiGreaterThan className=" display : inline-block text-gray-500 " />
                 </div>
                 <div>
                   <div className=" display : inline-block px-2  bg-gray-300 rounded-xl mr-2"> 3 </div>
                   <p className=" display : inline-block mr-3 "> Food & Drinks </p>
                   <PiGreaterThan className=" display : inline-block text-gray-500 " />

                 </div>
                 <div>
                   <div className=" display : inline-block px-2 bg-gray-300 rounded-xl mr-2 "> 4 </div>
                   <p className=" display : inline-block mr-3 "> Payment </p>

                 </div>
             </div>
           </div>
             <div className=" ml-12 mr-12">
               <div className=" text-center ml-16 mr-16 shadow-xl"> < Selectdate /> </div>

             <div className=" flex flex-col gap-2 m-3 shadow-xl p-6  ml-12 mr-12">
                <p className=" text-gray-800 font-bold text-xl mb-2 "> <IoLocationOutline className=" display : inline-block"/>  Select Theater</p>
                <div className=" border-2 rounded-md border-gray-400 p-3"> 
                    <p className=" font-bold text-xl"> PVR Cinema Downtown </p>
                    <p>  <IoLocationOutline className=" display : inline-block font-semibold "/>  123km Main St . 2.5 </p>
                </div>
                <div className=" border-2 rounded-md border-gray-400 p-3">
                    <p className=" font-bold text-xl" > INNOX Megaplex </p>
                    <p> <IoLocationOutline className=" display : inline-block font-semibold "/> 456 km Central Ave. 3.2 </p>
                </div>
                <div className=" border-2 rounded-md border-gray-400 p-3">
                    <p className=" font-bold text-xl" > Cinepolis Mall</p>
                    <p> <IoLocationOutline className=" display : inline-block font-semibold "/> 789 km Shopping District. 4.1</p>
                </div>
             </div>

             </div>

             <div className="  m-4 shadow-xl p-8  ml-20 mr-20 ">
                <p className=" font-bold text-xl"> <HiOutlineTicket className=" display : inline-block"/> Booking Summary </p>
                <div className=" flex flex-col gap-4 mt-3 ">
                    <div className=" ml-12 mb-2 ">  
                         <div className=" font-bold text-xl" > The Quantum Paradox </div>
                         <div> Sci-Fi, Thriller </div>
                         <div className=" text-orange-900 bg-yellow-300 px-1 mt-1 display : inline-block  "> <FaRegStar className=" display : inline-block " /> <p className=" display : inline-block"> 4.5  </p></div>
                    </div>
                    <hr className=" text-gray-400" /> 
                    <div className=" flex flex-col gap-2 mt-2">
                        <div className=" flex flex-row justify-between"> 
                            <div> Subtotal</div>
                            <div> ₹ 0</div>
                        </div>
                        <div className=" flex flex-row justify-between"> 
                            <div> Convinience Fee</div>
                            <div> ₹ 0.0</div>
                        </div>
                     <hr className=" text-gray-400" />
                     </div>
                     <div className=" flex flex-row justify-between font-bold text-xl" > 
                        <div>Total Ammount</div>
                        <div> ₹ 0.0</div>
                     </div>

                     <div className="flex flex-row justify-center bg-gradient-to-r from-blue-900 to-white p-4 text-white py-2 ">
                        <div > Continue <PiGreaterThan className=" display : inline-block text-white ml-2 " /> </div> </div>
                </div>
            </div>
        </div>

)
}

export default SelectShowPage;