import React, { useState } from "react";
import { TfiTicket } from "react-icons/tfi";
import { FaLessThan } from "react-icons/fa6";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { PiGreaterThan } from "react-icons/pi";
import SelectTheater from "@/components/SelectShowPage/SelectTheater";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import SelectedSeatsComp from "../SelectSeatPage";
import FoodDrinksPage from "../MovieBookingPage/Food&DrinksPage";
import MoviePaymentMethod from "../MovieBookingPage/MoviePaymentMethod";
import { IoIosArrowBack } from "react-icons/io";

const SelectShowPage = () => {


  const { state } = useLocation();
  const [button, setbutton] = useState("Select Show");
  const navigate = useNavigate()

  console.log(state.value.name);

  const selectpageindex = [
    {
      id: 1,
      name: "Select Show",
      comp : <SelectTheater  value={state.value}  />
    },
    {
      id: 2,
      name: "Select Seats",
      comp : <SelectedSeatsComp/>,
    },
    {
      id: 3,
      name: "Food & Drinks",
      comp : <FoodDrinksPage/>,
    },
    {
      id: 4,
      name: "Payment",
      comp : <MoviePaymentMethod/>,
    },
  ];


  const HandleClick = ()=> {
    if(button === "Select Show")
      <SelectedSeatsComp />
      // setbutton === "select"

  }

  return (
    <div>
      {/* Navbar */}
      <div className=" flex flex-row justify-between px-14 mt-5">
        <div className="flex flex-row gap-2 items-center justify-between mb-2" >
          <div className=" cursor-pointer rounded-lg p-1 text-lg hover : underline-offset-0 "> <FaLessThan className=" display : inline-block" />
            <div onClick={() => navigate("/")} className=" px-2 display : inline-block ">  Back </div>
          </div>
          <div>
            <PiBuildingApartmentFill className="display : inline-block w-8 h-8 bg-gray-600 shadow p-2 text-white rounded-lg" />
            <div className=" display : inline-block px-2 font-semibold text-lg ">locate360</div></div>
        </div>
        <div className=" bg-orange-500 px-1 rounded-xl  text-white">
          <TfiTicket className="display : inline-block " />
          <div className=" display: inline-block p-1 ">{state.value.name}</div>
        </div>
      </div>

      <div>

        {/* Home compo added */}

        <div className=" w-full ">
          {/* <Home />  */}

          <div className='px-15 w-full text-white bg-gradient-to-r from-violet-900 to-red-200 py-3 mt-2'>
            <img src={state.value.image} alt="" className='rounded-2xl py-2 w-32 h-40' />
            <button className='bg-violet-300 rounded-md text-sm flex p-1'>
              Now Booking
            </button>
            <p className='md:text-5xl font-bold text-3xl mt-2'>{state.value.name}</p>
            <div className='flex gap-4 mt-3'>
              <div>
                <button className='bg-violet-300 rounded-md text-sm p-1'>{state.value.genre}</button>
              </div>
              <div>2h 30min</div>
              <div>UA</div>
              <div>2025</div>
            </div>
            <div className='py-2'>Experience the ultimate cinematic adventure with state-of-the-art sound</div>
          </div>

        </div>

        <div className=" flex flex-row justify-center gap-12 mt-6 mb-4">

          {selectpageindex.map((items) => (
            <div >
              <div className=" display : inline-block px-2  bg-gray-500 rounded-xl mr-2 text-white"> {items.id} </div>
              <button onClick={() => setbutton(items.name)} className=" display : inline-block mr-3 font:black hover:scale-105"> {items.name}</button>
              <PiGreaterThan className=" display : inline-block text-gray-500 " />
            </div>
          ))}

        </div>

        < div >

        {
        
        selectpageindex.map((item) => (
        button === item.name &&
         <div> <div className=" ml-12 mr-12 mt-5">
            {item.comp}
          </div>

        <div onClick={ ()=>  setbutton(selectpageindex[(item.id)].name)} className="flex flex-row justify-center bg-blue-900  text-white py-2 m-4 shadow-xl p-8  ml-15 mr-15 ">
          <div  > Continue <PiGreaterThan className=" display : inline-block text-white ml-2 " /> </div> </div> 
              

             {item.id >= 2 &&
           <button

           onClick={()=> setbutton(selectpageindex[(item.id-2)].name)}    
                className="flex justify-center hover:bg-gray-100 cursor-pointer w-full gap-3 border border-gray-300 rounded-xl text-sm p-2 my-4 font-medium"
              >
                <div>Back</div>
                <IoIosArrowBack className="my-auto" />
              </button> }
          </div>
          ))} 

      </div>



      </div>

      
    </div >
  )
}

export default SelectShowPage;