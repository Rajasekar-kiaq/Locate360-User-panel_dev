import React, { useState } from "react";
import { TfiTicket } from "react-icons/tfi";
import { FaLessThan } from "react-icons/fa6";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { PiGreaterThan } from "react-icons/pi";
import { IoLocationOutline } from "react-icons/io5";
import { HiOutlineTicket } from "react-icons/hi";
import { FaRegStar } from "react-icons/fa";
import Home from "@pages/Bookings/Movie/SelectShowPage/Components/Home";
import Selectdate from "@pages/Bookings/Movie/SelectShowPage/Components/SelectDate";
import { useNavigate } from "react-router-dom";
import Time from "./Components/Time";

const SelectShowPage = () =>{

  const navigate = useNavigate();
  const [timeshow,settimeshow] = useState(false);
  const [time, settime] = useState();
  const [theater,settheater] = useState("");
  const [date,setdate] = useState();
  const [amount, setamount] = useState();


  const theaterPrices = {
  "PVR Cinema Downtown": 550,
  "INNOX Megaplex": 320,
  "Cinepolis Mall": 900,
};


  const HandleTheater = (theatername) =>{
    // console.log(timeshow);
    settimeshow(true);
    settheater(theatername);
    // console.log(timeshow);
    setamount(theaterPrices[theatername]);


     console.log(theater);
    

  }

  const HandleContinue = () =>{

    if(date && time && theater ){
        navigate(`/selectseats/${theater}`);
    }

    else{
      alert( " click all the three date time and theater ");
    }
     
  }


  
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
               <div className=" text-center ml-16 mr-16 shadow-xl"> < Selectdate setdate = {setdate} /> </div>

             <div className=" flex flex-col gap-2 m-3 shadow-xl p-6  ml-12 mr-12">
                <p className=" text-gray-800 font-bold text-xl mb-2 "> <IoLocationOutline className=" display : inline-block"/>  Select Theater</p>
                <div onClick = { () => HandleTheater("PVR Cinema Downtown")}
                className=" border-2 rounded-md border-gray-400 p-3 hover:bg-blue-200 text-left "> 
                    <p className=" font-bold text-xl"> PVR Cinema Downtown </p>
                    <p>  <IoLocationOutline className=" display : inline-block font-semibold "/>  123km Main St . 2.5 </p>
                      {
                        theater === "PVR Cinema Downtown" && <Time settime = {settime } />
                      }
                </div>

                <div onClick = { () => HandleTheater("INNOX Megaplex") }
                className=" border-2 rounded-md border-gray-400 p-3 hover:bg-blue-200 text-left ">
                    <p className=" font-bold text-xl" > INNOX Megaplex </p>
                    <p> <IoLocationOutline className=" display : inline-block font-semibold "/> 456 km Central Ave. 3.2 </p>
                    {
                        theater === "INNOX Megaplex" && <Time settime = {settime } /> 
                    }
                </div>
                
                <div onClick = { () => HandleTheater("Cinepolis Mall") }
                className=" border-2 rounded-md border-gray-400 p-3 hover:bg-blue-200 text-left">
                    <p className=" font-bold text-xl" > Cinepolis Mall</p>
                    <p> <IoLocationOutline className=" display : inline-block font-semibold "/> 789 km Shopping District. 4.1</p>
                    {
                       theater === "Cinepolis Mall" && <Time settime = {settime }  />

                    }
                </div>
             </div>

             </div>

             <div className="  m-4 shadow-xl p-8  ml-20 mr-20 ">
                <p className=" font-bold text-xl"> <HiOutlineTicket className=" display : inline-block"/> Booking Summary </p>
                <div className=" flex flex-col gap-4 mt-3 ">
                    <div className=" ml-12 mb-2 ">  
                         <div className=" font-bold text-xl" > The Quantum Paradox </div>
                         <div> {theater} </div>
                         <div className=" text-sm"> {time} , {date}  </div> 
                        
                         <div className=" text-orange-900 bg-yellow-300 px-1 mt-1 display : inline-block  "> <FaRegStar className=" display : inline-block " /> <p className=" display : inline-block"> 4.5  </p></div>
                    </div>
                        </div>
                        <div className=" flex flex-row justify-between"> 
                            <div> Convinience Fee</div>
                            <div> {amount} </div>
                        </div>
                     <hr className=" text-gray-400" />
                     </div>
                     <div className=" flex flex-row justify-between font-bold text-xl m-4 shadow-xl p-8  ml-20 mr-20" > 
                        <div>Total Ammount</div>
                        <div> {amount} </div>
                     </div>

                     <div onClick={HandleContinue} className="flex flex-row justify-center bg-blue-900 p-4 text-white py-2 m-4 shadow-xl p-8  ml-20 mr-20 ">
                        <div  > Continue <PiGreaterThan className=" display : inline-block text-white ml-2 " /> </div> </div>
                </div>
        

)
}

export default SelectShowPage;