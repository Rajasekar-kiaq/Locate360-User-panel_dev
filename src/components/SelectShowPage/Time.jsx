import React, { useState } from "react";
import Times from "./TimeData.jsx";
const Time = ({settime}) =>{
     const [times] = useState(Times);
    return (

        <div className="flex flex-row justify-around "> 
            {
                times.map((items) => (
            <div className="flex flex-row justify-around p-2 rounded-xl ">
                        <button onClick={()=> settime(items.time) } className="hover:bg-white p-1 rounded-xl "> {items.time}  </button >
            </div>  )) } 
        </div>
    )
}

export default Time;
