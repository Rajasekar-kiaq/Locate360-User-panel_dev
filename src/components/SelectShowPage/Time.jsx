import React, { useState } from "react";
import Times from "./TimeData.jsx";
const Time = ({time,settime}) =>{
     const [times] = useState(Times);
     const[selectedTime,setSelectedtime]=useState()
    return (

        <div className="flex flex-row justify-around "> 
            {
                times.map((items) => (
            <div className={`flex flex-row justify-around p-2 rounded-xl `}>
                        <button onClick={()=> settime(items.time) } className={`hover:bg-white hover:text-black p-1 rounded-xl ${time ===items.time?"bg-white text-black":"text-white bg-green-500"}`}> {items.time}  </button >
            </div>  )) } 
        </div>
    )
}

export default Time;
