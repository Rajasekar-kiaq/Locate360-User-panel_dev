import React, { useState } from "react";
import { FaLessThan } from "react-icons/fa6";
import { PiBuildingApartmentFill } from "react-icons/pi";
import { CiGrid41 } from "react-icons/ci";
import { TfiMenuAlt } from "react-icons/tfi";
import { FaTag } from "react-icons/fa6";
import DDCards from "../../../components/Deals&Discount/DDCards";
import { useNavigate } from "react-router-dom";
import DDCardsList from "../../../components/Deals&Discount/DDCardsList";
import DDCardPage from "../../../components/Deals&Discount/DDcardpage";
import data from "../../../components/Deals&Discount/data.jsx";

const DealsDiscountPage2 = () =>{
    const navigate = useNavigate();
    const [state,setstate] = useState("col");
    const [dddata,setdddata] = useState(data);

    const dealsButton = [
        {  
            id : 1, 
            name : "All Offers"
        },
        {  
            id : 2, 
            name : "Food & Dining"
        },
        {  
            id : 3, 
            name : "Spa & Wellness"
        },
        {  
            id : 4, 
            name : "Shopping"
        }
    ]


    return(
       <div> 

        <div className=" flex flex-row justify-between"> 
                         <div className = "flex flex-row justify-between " > 
                               <div className=" px-2 hover:bg-blue-100 rounded-lg"> <FaLessThan className=" display : inline-block"/>
                               <div onClick ={()=> navigate("/")}className=" px-2 display : inline-block ">  Back </div> 
                               </div>
                               <div> 
                                <PiBuildingApartmentFill className="display : inline-block w-8 h-8 bg-gray-600 shadow p-2 text-white rounded-lg"/>
                                <div className=" display : inline-block px-2 font-semibold text-lg ">locate360</div></div>
                         </div>


                         <div className="flex flex-row">

                           <div  onClick={() => setstate("col")}> <CiGrid41 className=" display : inline-block  text-xl font-bold w-8 h-8 mb-1 mr-3 bg-black text-white px-2 rounded-full" /> 
                            </div> 
                           <div onClick={() => setstate("list")}>  <TfiMenuAlt className=" display : inline-block  text-xl font-bold w-8 h-8 mb-1 px-2 bg-white text-black rounded-full"/>  
                            </div> 
                         </div>
                        
                     </div>

                <div> 

                    <div className="h-90 bg-cover bg-center flex flex-col justify-center px-6 text-white mt-2 bg-gradient-to-br from-orange-500 to-pink-700">            
                                    <div className="flex flex-col items-center gap-4">
                                        
                                       <div className=" text-bold bg-gray-100 px-4 text-black w-42  text-lg opacity-50 py-2 rounded-sm ">
                                          <FaTag className=" display : inline-block"/>  Special Offers
                                    </div>
                                        <h1 className="text-4xl font-extrabold mt-1">Amazing Deals And Discounts</h1>
                    
                                        <div className="flex items-center gap-2  mt-1 text-semibold text-xl opacity-90">
                                           Save Big With Exclusive Offers from top Bussiness in your Area
                                        </div>
                                        <div className=" bg-white px-4 py-2 text-xl  rounded-sm text-orange-700">
                                            4  Active Offers 
                                        </div>

                                    </div>

                                    
                                </div>

                                <div className="shadow-md py-4 px-1">
                                        <div className=" flex flex-row justify-start gap-6 ml-16">
                                           { dealsButton.map((items) => (
                                            <div key={items.id}className="hover:bg-black hover:text-white text-black rounded-xl border-1 border-gray-400 px-4 py-1"> {items.name } </div>
                                           ))}
                                        </div>
                                    </div>
                    <div className="mt-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 px-16 mt-4">
                     
                      {
                        state == "col" &&
                        dddata.map((items) =>(

                            <div key = {items.id}>

                                   <DDCards items = {items} />
                            
                            </div>
                        ))
                      }

                    </div>


                    <div>
                     
                      {
                        state == "list" &&
                        dddata.map((items) =>(

                            <div key = {items.id}>

                                   <DDCardsList key={items} items = {items} />
                            
                            </div>
                        ))
                      }

                    </div>

                    </div>

                </div>




                {/* <div> 
                    {  dddata.map(
                        (items) =>(
                            < DDCardPage  items = {items}/>
                        ) ) }
                    
                </div> */}

       </div>
    );

}

export default DealsDiscountPage2;