import React, { useState } from "react";
import Times from "./TimeData.jsx";
const Time = ({settime}) =>{
     const [times] = useState(Times);
     const[selectedTime,setSelectedtime]=useState()
    return (

        <div className="flex flex-row justify-around "> 
            {
                times.map((items) => (
            <div className="flex flex-row justify-around p-2 rounded-xl ">
                        <button onClick={()=> {settime(items.time) 
                            setSelectedtime(items.time)}
                        } 
                        className={` p-1 rounded-xl ${selectedTime===items.time?"bg-gray-600 rounded-2xl text-white":"bg-white hover:bg-gray-500 hover:text-white"}`}  > {items.time}  </button >
            </div>  )) } 
        </div>
    )
}

export default Time;
