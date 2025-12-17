import React, { useState } from "react";
import { FaBuilding } from "react-icons/fa";
import Imgh from "@assets/SearchPageImg/imgh.jpg";
import SearchPageRow1 from "@pages/Service Management/SearchPage/Components/SearchPGRow1";
import Img1 from "@assets/SearchPageImg/images1.jpg";
import Img2 from "@assets/SearchPageImg/images2.jpg";
import Img3 from "@assets/SearchPageImg/images3.jpg";
import Img4 from "@assets/SearchPageImg/images4.jpg";
import Img5 from "@assets/SearchPageImg/images5.jpg";
import Img6 from "@assets/SearchPageImg/images6.jpg";
import Img7 from "@assets/SearchPageImg/images7.jpg";
import Img8 from "@assets/SearchPageImg/images8.jpg";
import Img10 from "@assets/SearchPageImg/images10.jpg";
import Img9 from "@assets/SearchPageImg/images9.jpg";
import Img11 from "@assets/SearchPageImg/images11.jpg";
import { LuArrowUpDown } from "react-icons/lu";
import { FaAngleDown } from "react-icons/fa";
import { TfiMenuAlt } from "react-icons/tfi";
import { useNavigate } from "react-router-dom";

const SearchPage = () => {
    const navigate = useNavigate();
    const [carddata,setcarddata] = useState([
        {
            id : 1,
            img : Img1,
            name : "The Grand",
            star : "4.5",
            reviews : 234,
            opinion : "Popular Choice",
            info : " Fine Dining experience with Authentic Indian cuisine and modern ambiance",
            location : "123 Main Street, Downtown ",
            km : " 1.2 km away ",
            amount : "&&&"

        },
        {
            id : 2,
            img : Img2,
            name : "The Grand",
            star : "4.5",
            reviews : 234,
            opinion : "Popular Choice",
            info : " Fine Dining experience with Authentic Indian cuisine and modern ambiance",
            location : "123 Main Street, Downtown ",
            km : " 1.2 km away ",
            amount : "&&&"

        },
        {
            id : 3,
            img : Img3,
            name : "The Grand",
            star : "4.5",
            reviews : 234,
            opinion : "Popular Choice",
            info : " Fine Dining experience with Authentic Indian cuisine and modern ambiance",
            location : "123 Main Street, Downtown ",
            km : " 1.2 km away ",
            amount : "&&&"

        },
        {
            id : 4,
            img : Img4,
            name : "The Grand",
            star : "4.5",
            reviews : 234,
            opinion : "Popular Choice",
            info : " Fine Dining experience with Authentic Indian cuisine and modern ambiance",
            location : "123 Main Street, Downtown ",
            km : " 1.2 km away ",
            amount : "&&&"

        }
    ]
    )

    return (

        <div>

            <div
                className="h-90 bg-cover bg-center flex flex-col justify-center px-6 text-white"
                style={{ backgroundImage: `url(${Imgh})` }}>
                <div onClick={ ()=> navigate("/")} className="ml-15"><p className=" text-semibold text-xl opacity-90">
                    Home  › <span className="font-semibold m-2">All Categories</span>
                </p>
                    <h1 className="text-6xl font-extrabold mt-1">Search Results</h1>

                    <div className="flex items-center gap-2  mt-1 text-semibold text-xl opacity-90">
                        <FaBuilding className="mt-4" />
                        <span className=" mt-4">30 businesses
                            found</span>
                    </div>
                </div>
            </div>

            <div className=" flex flex-row justify-end ">
                <button className=" px-3 py-2 border-1 border-gray-300 mt-2 text-xl font-semibold rounded-2xl">
                    <LuArrowUpDown className=" display : inline-block w-4 h-4 mr-2" />
                    Most Relevant
                    <FaAngleDown className=" display : inline-block ml-4" /> </button>


                <div className=" border-1 border-gray-200 px-3 mt-2 ml-2 mr-2 rounded-lg py-2 bg-gray-300">
                    <div className=" bg-white px-4 py-2 mr-2 w-10 h-7 rounded-xl display : inline-block ">  </div><TfiMenuAlt className=" display : inline-block mb-4 text-xl font-bold " />
                </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {carddata.map((images)=>(
                    <SearchPageRow1 key={images.id} images={images}/>
                         
                )) }
            </div>

        </div>

    )


}

export default SearchPage;