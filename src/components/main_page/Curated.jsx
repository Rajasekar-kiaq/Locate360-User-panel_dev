import React from "react";
import { BsStars } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa6";
import cimage1 from "@/assets/curated/cimage1.jpg";
import cimage2 from "@/assets/curated/cimage2.jpg";
import cimage3 from "@/assets/curated/cimage3.jpg";
import cimage4 from "@/assets/curated/cimage4.jpg";
import cimage5 from "@/assets/curated/cimage5.jpg";
import cimage6 from "@/assets/curated/cimage6.jpg";


const Curated = () =>{

    const data = [
        {
           img : cimage1,
           name : "Top rated Restaurants",
           details : "Best dinin Restaurants in your city",
           places : "127 places"
        },
        {
           img : cimage2,
           name : "Luxury SPA & Saloons",
           details : "Pamper yourself with premium services",
           places : "89 places"
        },
        {
           img : cimage3,
           name : "Weekend Gateways",
           details : "Perfect hotel ",
           places : "158 places"
        },
        {
           img : cimage4,
           name : "Emergency Services",
           details : "24/7 available services",
           places : "171 places"
        },
        {
           img : cimage5,
           name : "Home Improvements",
           details : "Transform your Living Space",
           places : "71 places"
        },
        {
           img : cimage6,
           name : "Fitness Centers",
           details : "Stav Fit and Health",
           places : "27 places"
        },

    ];

    

        return(
            <div className="px-6"> 
                <div className="bg-orange-500 rounded-md text-white display : inline-block p-1"><BsStars className="display : inline-block"/> Featured Collections</div>
                <div className="flex flex-row justify-between"> 
                   <div> <p className="text-3xl mt-4 font-bold"> Curated Just for you </p>
                    <p className="text-gray-700"> Explore handpicked collections of top rated bussiness</p></div>
                    <div className="border border-gray-3x00 p-1 px-2 rounded-lg cursor-pointer hover:bg-gray-200 transition transform duration-300 font-medium h-10 mr-4"> <span className="pt-2">View All </span><FaArrowRight className="display : inline-block"/></div>
                </div>

                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2 ">
                    { 
                        data.map((items)=>(
                    <div
                            className="bg-cover h-50 w-full rounded-xl cursor-pointer px-3 mt-6 relative transition-all text-black duration-300 filter grayscale hover:grayscale-0 "
                            style={{ backgroundImage: `url(${items.img})` }}
                            
                          >
                            <div className=" flex flex-col justify-end absolute bottom-4 text-white ">
                              <div>
                                <p className="font-bold text-2xl"> {items.name}</p>
                                <p> {items.details} </p>
                                <p> {items.places} </p>
                              </div> 
                            </div>
                          </div>))} 
                </div>

            </div>
        )

    }

    export default Curated;