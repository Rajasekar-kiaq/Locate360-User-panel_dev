import { outdata } from "@/components/bill_details_travel_booking/BillTravelData";
import React, { useState } from "react";
import BillTravelComp from "@/components/bill_details_travel_booking/BillTravelComp";
import { PiLessThanBold } from "react-icons/pi";
import { LuBuilding2 } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { routePath } from "@/routes/routePath";


const BillTravel = () => {
    const [data] = useState(outdata);
    const navigate = useNavigate()

    return (
        <>
          <div className="flex mt-4 px-10">
        <div className="flex">
         <div className=" cursor-pointer rounded-lg py-2 hover:bg-black hover:text-white hover:scale-95"> <PiLessThanBold className=" display : inline-block" />
            <div onClick={() => navigate(`${routePath.app.dashboard}`)} className=" px-2 display : inline-block ">  Back </div>
          </div>
          <LuBuilding2 className="m-2 bg-black text-white w-6 h-6 rounded-md p-1 " />
          <p className="m-1 text-xl font-semibold">Locate360</p>
        </div>
      </div>

            <div>
                       
                {  
                data.map((item) => (
                    <BillTravelComp key={item.id} items={item} /> ))
                }
            
            </div> 
           
                </>
     
    );
}

export default BillTravel;