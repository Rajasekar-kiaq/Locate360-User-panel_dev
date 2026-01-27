import React from "react";
import { BsStars } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa6";
import cimage1 from "@/assets/Curated/cimage1.jpg";
import cimage2 from "@/assets/Curated/cimage2.jpg";
import cimage3 from "@/assets/Curated/cimage3.jpg";
import cimage4 from "@/assets/Curated/cimage4.jpg";
import cimage5 from "@/assets/Curated/cimage5.jpg";
import cimage6 from "@/assets/Curated/cimage6.jpg";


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
           name : "Top rated Restaurants",
           details : "Best dinin Restaurants in your city",
           places : "127 places"
        },
        {
           img : cimage3,
           name : "Top rated Restaurants",
           details : "Best dinin Restaurants in your city",
           places : "127 places"
        },
        {
           img : cimage4,
           name : "Top rated Restaurants",
           details : "Best dinin Restaurants in your city",
           places : "127 places"
        },
        {
           img : cimage5,
           name : "Top rated Restaurants",
           details : "Best dinin Restaurants in your city",
           places : "127 places"
        },
        {
           img : cimage6,
           name : "Top rated Restaurants",
           details : "Best dinin Restaurants in your city",
           places : "127 places"
        },

    ];

    

        return(
            <div className="px-3"> 
                <div className="bg-orange-500 rounded-md text-white w-50"><BsStars className="display : inline-block"/> Featured Collections</div>
                <div className="flex flex-row justify-between"> 
                   <div> <p className="text-3xl mt-4 font-bold"> Curated Just for you </p>
                    <p className="text-gray-700"> Explore handpicked collections of top rated bussiness</p></div>
                    <div className="border-1 border-gray-3x00 p-1 px-2 rounded-lg h-10 mr-4"> View All <FaArrowRight className="display : inline-block"/></div>
                </div>

                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2 hover:shadow-lg">
                    {
                        data.map((items)=>(
                    <div
                            className="bg-cover h-50 w-104 rounded-xl cursor-pointer relative px-3 mt-6"
                            style={{ backgroundImage: `url(${items.img})` }}
                            
                          >
                            <div className=" flex flex-col justify-end absolute bottom-4 text-white ">
                              <div>
                                <p className="font-bold text-2xl"> {items.name}</p>
                                <p> {items.details} </p>
                                <p> {items.details} </p>
                              </div>
                            </div>
                          </div>))}
                </div>

            </div>
        )

    }

    export default Curated;