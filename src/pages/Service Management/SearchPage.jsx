import React from "react";
import { FaBuilding } from "react-icons/fa";
import Imgh from "../../../public/SearchPageImg/imgh.jpg";
import SearchPageRow1 from "./Components/SearchPGRow1";
import Img1 from "../../../public/SearchPageImg/images1.jpg";
import Img2 from "../../../public/SearchPageImg/images2.jpg";
import Img3 from "../../../public/SearchPageImg/images3.jpg";
import Img4 from "../../../public/SearchPageImg/images4.jpg";
import Img5 from "../../../public/SearchPageImg/images5.jpg";
import Img6 from "../../../public/SearchPageImg/images6.jpg";
import Img7 from "../../../public/SearchPageImg/images7.jpg";
import Img8 from "../../../public/SearchPageImg/images8.jpg";
import Img10 from "../../../public/SearchPageImg/images10.jpg";
import Img9 from "../../../public/SearchPageImg/images9.jpg";
import Img11 from "../../../public/SearchPageImg/images11.jpg";
import { LuArrowUpDown } from "react-icons/lu";
import { FaAngleDown } from "react-icons/fa";
import { TfiMenuAlt } from "react-icons/tfi";

const SearchPage= () =>{

   
    return(

      <div>

          <div
            className="h-90 bg-cover bg-center flex flex-col justify-center px-6 text-white"
            style={{backgroundImage:`url(${Imgh})`}}>
            <div className="ml-15"><p className=" text-semibold text-xl opacity-90">
                Home › <span className="font-semibold m-2">All Categories</span>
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
                <LuArrowUpDown className=" display : inline-block w-4 h-4 mr-2"/>
                Most Relevant
                <FaAngleDown  className=" display : inline-block ml-4"/> </button>


                <div className=" border-1 border-gray-200 px-3 mt-2 ml-2 mr-2 rounded-lg py-2 bg-gray-300"> 
                <div className=" bg-white px-4 py-2 mr-2 w-10 h-7 rounded-xl display : inline-block ">  </div><TfiMenuAlt className=" display : inline-block mb-4 text-xl font-bold "/>
                </div>

           </div>

               <div className=" flex flex-col lg:flex-row justify-end">

                  <div> </div>
                  

                  <div>
                  <div className=" flex flex-col lg:flex-row mt-4 ml-4 flex-row gap-3 justify-end">

                     <SearchPageRow1 images={Img1} />
                     <SearchPageRow1 images={Img2} />
                     <SearchPageRow1 images={Img3} />

                  </div>


                  <div className=" flex flex-col lg:flex-row mt-4 ml-4 flex-row gap-3 justify-end">

                     <SearchPageRow1 images={Img4} />
                     <SearchPageRow1 images={Img5} />
                     <SearchPageRow1 images={Img6} />
                     
                  </div>


                  <div className=" flex flex-col lg:flex-row mt-4 ml-4 flex-row gap-3 justify-end">

                     <SearchPageRow1 images={Img7} />
                     <SearchPageRow1 images={Img8} />
                     <SearchPageRow1 images={Img9} />
                     
                  </div>


                  <div className=" flex flex-col lg:flex-row mt-4 ml-4 flex-row gap-3 justify-end">

                     <SearchPageRow1 images={Img10} />
                     <SearchPageRow1 images={Img11} />
                     <SearchPageRow1 images={Img6} />
                     
                  </div>


                  </div>
                  
                  
                  
                  
               </div>

        </div>




    )


}

export default SearchPage;