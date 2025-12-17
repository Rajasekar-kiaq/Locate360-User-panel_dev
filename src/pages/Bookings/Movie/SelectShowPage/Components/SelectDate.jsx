import React, { useState } from 'react';
import { MdOutlineDateRange } from "react-icons/md";

const Selectdate = () => {

  const[date, setdate] = useState("");
  console.log(date);
  
  

  return (
    <div className='border-gray-100 border-1 rounded-xl px-4'>
        <p className='font-bold text-xl text-start px-1 py-4 '> <MdOutlineDateRange  className=' display : inline-block'/>Select Date</p>
    <div className='flex flex-col lg:flex-row  '>
        
        <button  onClick = { ()=> setdate("mon") }
            className='m-3 px-10 py-1 border hover:bg-black hover:text-white border-gray-300 rounded-xl  lg:w-44 text-md'>
            <p>Mon</p>
            <p className='font-black'>Nov 17</p>
        </button>
        
        <button onClick={ ()=> setdate("tues")}
        className='m-3 px-10 py-1 border hover:bg-black hover:text-white border-gray-300 rounded-xl  lg:w-44 text-md'>
            <p>Tues</p>
            <p className='font-black'>Nov 18</p>
        </button>

        <button onClick={()=> setdate("wed")}
        className='hover:bg-black hover:text-white m-3 px-9 py-1 border border-gray-300 rounded-xl lg:w-44 text-md'>
            <p>Wed</p>
            <p className='font-black'>Nov 19</p>
        </button>

        <button onClick={ ()=> setdate("thur")}
        className='m-3 px-10 py-1 border hover:bg-black hover:text-white border-gray-300 rounded-xl lg:w-44 text-md'>
            <p>Thur</p>
            <p className='font-black'>Nov 20</p>
        </button>

        <button onClick={ ()=> setdate("fri")}
        className='m-3 px-10 py-1 border hover:bg-black hover:text-white border-gray-300 rounded-xl lg:w-44 text-md'>
            <p>Fri</p>
            <p className='font-black'>Nov 21</p>
        </button>

        <button onClick={ () => setdate("sat")}
        className='m-3 px-10 py-1 border hover:bg-black hover:text-white border-gray-300 rounded-xl lg:w-44 text-md'>
            <p>Sat</p>
            <p className='font-black'>Nov 22</p>
        </button>

        <button onClick={ () => setdate("sun")}
        className='m-3 px-10 py-1 border hover:bg-black hover:text-white border-gray-300 rounded-xl lg:w-44 text-md'>
            <p>Sun</p>
            <p className='font-black'>Nov 23</p>
        </button>
    </div>
    </div>
  )
}

export default Selectdate;