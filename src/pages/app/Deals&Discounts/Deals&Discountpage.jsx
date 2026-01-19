import React, { useState } from "react";
import { FaTag } from "react-icons/fa6";
import DDCardPage from "../../../components/Deals&Discount/DDcardpage";
import datacards from "../../../components/Deals&Discount/data";

const DealsDiscountPage = () =>{
    const [dddatacards] = useState(datacards);
    
    return (
      <div>

        <div className=" flex flex-col items-center gap-3">
          <div className=" text-bold px-4 text-black w-42  text-lg text-orange-600 border-orange-500 border-1 bg-orange-100 py-2 rounded-sm ">
                 <FaTag className=" display : inline-block"/>  Special Offer
          </div>
          <div className=" text-2xl font-bold"> Limited Time Deals </div>
          <div className="text-gray-700"> Dont Miss out on these Exclusive Offers from top-rated Bussiness</div>
        </div>


        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 px-2 mt-4">
          {
          dddatacards.map((items)=>(
                  <DDCardPage key = {items.id} items = {items}/>
          ))
        }

        </div>
        
        

      </div>
    );

}

export default DealsDiscountPage;