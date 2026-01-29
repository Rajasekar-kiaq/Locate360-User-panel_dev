import { outdata } from "@/components/BillDetailsTravelBooking/BillTravelData";
import React, { useState } from "react";
import BillTravelComp from "@/components/BillDetailsTravelBooking/BillTravelComp";


const BillTravel = () => {
    const [data] = useState(outdata);

    return (
        <div>

            <div>
                       
                {  
                data.map((item) => (
                <BillTravelComp key={item.id} items={item} /> ))
               }
            
            </div> 
           
        </div>
    );
}

export default BillTravel;