import React, { useState } from "react";

const Time = ({settime}) =>{

    return (
        <div> 
            <div className="flex flex-row justify-around ">
                        <button onClick={() =>   settime("10:00") } className="hover:bg-white "> 10:00 pm </button >
                        <button onClick={() =>   settime("12:00") } className="hover:bg-white "> 12:00 pm </button >
                        <button onClick={() =>  settime("2:00") } className="hover:bg-white "> 2:00 pm </button >
                        <button onClick={() =>  settime("4:00") } className="hover:bg-white "> 4:00 pm </button >        
            </div>   

        </div>
    )
}

export default Time;
