import React, { useState } from "react";

const Time = ({settime}) =>{
     const [times] = useState(Times);
    return (

        <div className="flex flex-row justify-around "> 
            {
                times.map((items) => (
             )) } 
        </div>
    )
}

export default Time;
