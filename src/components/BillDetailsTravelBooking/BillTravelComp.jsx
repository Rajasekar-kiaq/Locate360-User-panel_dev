import React from "react";
import { FaArrowRight } from "react-icons/fa6";
import { CiMobile2 } from "react-icons/ci";

const BillTravelComp = ({item}) => {


    return (
                <div> 

                    <div className=" flex flex-col gap-2 mb-4 items-center" >
                        <div className = {`${item.bg} w-12 rounded-full display : inline-block p-4 font-bold `}> < item.logo /> </div>
                        <div> {item.name} </div>
                        <div> {item.billdetails} </div>
                        <div> {item.logo}</div>
                    </div> 
                </div>
      

    );
}

export default BillTravelComp;