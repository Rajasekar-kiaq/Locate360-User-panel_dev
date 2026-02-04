import React from "react";
import { BsStars } from "react-icons/bs";
import cimage1 from "@/assets/Curated/cimage1.jpg";
import cimage2 from "@/assets/Curated/cimage2.jpg";
import cimage3 from "@/assets/Curated/cimage3.jpg";
import cimage4 from "@/assets/Curated/cimage4.jpg";
import cimage5 from "@/assets/Curated/cimage5.jpg";
import cimage6 from "@/assets/Curated/cimage6.jpg";
import { FaArrowRight } from "react-icons/fa6";
import KQ_Button from "@/common/kq_components/kq_button/KQ_Button";
import { useNavigate } from "react-router-dom";
import KQ_Card from "@/common/kq_components/kq_card/KQ_Card";


const Curated = () =>{

    const navigate = useNavigate()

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
                    <p className="text-gray-700"> Explore handpicked collections of top rated bussiness</p>
                    </div>

                            <KQ_Button
                            Icon={FaArrowRight}
                            className="border-1 border-gray-3x00 p-1 px-2 rounded-lg my-auto cursor-pointer hover:bg-gray-200 transition transform duration-300 font-medium mr-4 flex gap-2"
                            text="View All"
                            type="next"
                            onClick={() => navigate('/comingsoon')}
                            />

                </div>

                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-2 ">
                    { 
                        data.map((items)=>(
                  <KQ_Card
                  varient="Curated"
                  image={items.img}
                  title={items.name}
                  description={items.details}
                  text={items.places}
                  />
                  
                  ))} 
                </div>

            </div>
        )

    }

    export default Curated;