import React, { useState } from "react";
import { FaBuilding } from "react-icons/fa";
import Imgh from "@assets/SearchPageImg/imgh.jpg";
import SearchPageRow1 from "@pages/Service Management/SearchPage/Components/SearchPGRow1";
import Img1 from "@assets/SearchPageImg/images1.jpg";
import Img2 from "@assets/SearchPageImg/images2.jpg";
import Img3 from "@assets/SearchPageImg/images3.jpg";
import Img4 from "@assets/SearchPageImg/images4.jpg";
import { LuArrowUpDown } from "react-icons/lu";
import { FaAngleDown } from "react-icons/fa";
import { TfiMenuAlt } from "react-icons/tfi";
import { useNavigate } from "react-router-dom";
import { LiaFilterSolid } from "react-icons/lia";
import { FaStar } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";
import { MdOutlineVerified } from "react-icons/md";
import SearchList from "./Components/SearchList";
import { CiGrid41 } from "react-icons/ci";

const SearchPage = () => {
    const navigate = useNavigate();
    const [carddata,setcarddata] = useState([
        {
            id : 1,
            img : Img1,
            name : "The Grand",
            star : 4.5,
            reviews : 234,
            opinion : "Popular Choice",
            info : " Fine Dining experience with Authentic cuisine and ambiance",
            location : "123 Main Street, Downtown ",
            km : " 1.2",
            amount : "$$$",
            categories : "Restaurants",
            status : "Open Now"

        },
        {
            id : 2,
            img : Img2,
            name : "Pizza Paradize",
            star : 3.1,
            reviews : 567,
            opinion : "Quick Response Time",
            info : "Authentic wood-fired pizzas and Italian delicacies.",
            location : "45 college street University District",
            km : "2.3",
            amount : "$$",
            categories : "Hotels",
            status : "Open Now"

        },
        {
            id : 3,
            img : Img3,
            name : "Suschi Master ",
            star : 4.9,
            reviews : 423,
            opinion : "People Viewed this Today",
            info : " Premium Japanese Sushi and Shashmi by Experts Chefs ",
            location : "789 Harbour View, Waterfro ",
            km : " 3.5",
            amount : "$$$$",
            categories : "Homeservices",
            status : ""

        },
        {
            id : 4,
            img : Img4,
            name : "Caffe Mocha ",
            star : 4.6,
            reviews : 891,
            opinion : "Popular Choice",
            info : " Cozy coffee shop with artisan brews and fresh pasteries.",
            location : "22 Park Lane, Artis Distr",
            km : "0.8",
            amount : "$",
            categories : "Contractors",
            status : "",
            verify : "Verified"

        },
         {
            id : 5,
            img : Img2,
            name : " Luxury Stay Hotel ",
            star : 2.1,
            reviews : 456,
            opinion : "Quick Response Time",
            info : "Premium Hotel with world-class amentis and exceptional service .",
            location : "456 park Avenue, City Cen ",
            km : "2.5",
            amount : "$$$$",
            categories : "AutoServices",
            status : ""

        },
        {
            id : 6,
            img : Img1,
            name : "Budget In Express",
            star : 3.2,
            reviews : 234,
            opinion : "Quick Response Time",
            info : "comfortable and affordable accomodation for Travelers",
            location : "890 High 101, Bussiness distr",
            km : "5.2",
            amount : "$$",
            categories : "Beauty & SPA",
            status : "Open Now",
            verify : "Verified"

        }

    ]
    )

    const [categories, setcategories] = useState("ALL");
    const [star,setstar] = useState("ALL");
    const [amount,setamount] = useState("ALL");
    const [open,setopen] = useState("ALL");
    const [verify,setverify] = useState("ALL");
    const [list,setlist] = useState(true);

    const HandleList = () =>{
        setlist(!list);
    }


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

                <div  onClick = {() =>HandleList()}className=" border-1 border-gray-200 px-4 mt-3 ml-1 mr-1 rounded-lg py-1 bg-gray-300 mr-5 ">
                    {/* <div className=" bg-white px-2 py-1 mr-2 w-4 h-4 rounded-xl display : inline-block ">  </div> */}
                    
                    {
                        list ?
                        <CiGrid41 className=" display : inline-block  text-xl font-bold w-6 h-6 mb-1" /> :
                        <TfiMenuAlt className=" display : inline-block  text-xl font-bold w-6 h-6 mb-1"/>                         
                    }
                    
                </div>

            </div>
             

            <div className="flex flex-row justify-start "> 
            <div className=" w-50 border-1 border-gray-300 mr-4 px-4 mt-4 rounded-sm"> 
              <div className="flex flex-row justify-between mt-4">

                <div> 
                   <LiaFilterSolid  className="inline-block font-bold text-xl "/> <p className=" display : inline-block font-bold text-xl">Filters  </p> 
                </div>

                
              </div>
                <div> 
                    <p className=" font-semibold mt-2 "> Categories </p>
                    <div>
                        <div className="hover:font-bold "> 
                           <input type="radio" name="cat" onChange={() => setcategories("Restaurants")} />
                           <label> Restaurants </label>
                        </div> 
                        <div className="hover:font-bold ">
                           <input type="radio" name="cat" onChange={() => setcategories("Hotels")} />
                           <label> Hotels </label>
                        </div>
                        <div className="hover:font-bold "> 
                           <input type="radio" name="cat" onChange={() => setcategories("Homeservices")} />
                           <label> Homeservices </label>
                        </div>
                        <div className="hover:font-bold ">
                           <input type="radio" name="cat" onChange={() => setcategories("Contractors")} />
                           <label> Contractors </label>
                        </div>
                        <div className="hover:font-bold ">
                           <input type="radio" name="cat" onChange={() => setcategories("AutoServices")} />
                           <label> AutoServices </label>
                        </div>
                        <div className="hover:font-bold">
                            <input type="radio" name="cat" onChange={() => setcategories("Beauty & SPA")} />
                            <label> Beauty & SPA </label>
                        </div>

                    </div>

                </div> 

                <div>
                    <p className=" font-semibold mt-2"> Minimum Ratings </p>
                    <div>
                        <div className="hover:font-bold " onClick={()=> setstar(4.5)} > 
                            <button > <FaStar className=" display : inline-block text-yellow-400"/> 4.5
                         <span className="inline"> + </span> </button>
                        </div>
                        <div className="hover:font-bold " onClick={()=> setstar(4)}>
                            <button  > <FaStar className=" display : inline-block text-yellow-400"/> 4
                         <span className="inline"> + </span> </button>
                        </div>
                        <div className="hover:font-bold " onClick={()=> setstar(3.5)} > 
                            <button > <FaStar className=" display : inline-block text-yellow-400"/> 3.5
                         <span className="inline"> + </span> </button>
                        </div>
                        <div className="hover:font-bold " onClick={()=> setstar(3)} >    
                         <button  > <FaStar className=" display : inline-block text-yellow-400"/> 3
                         <span className="inline"> + </span> </button>
                         </div> 
                    </div>
                </div>
                <div>
                    <p className="font-semibold mt-2"> Price Range </p>
                    <div> 
                        <div onClick={() => setamount("$")} className=" border-1 px-3 mt-2 py-1 hover:bg-blue-200 hover:font-bold border-gray-300 rounded w-26 mr-2 inline-block rounded-xl text-center mt-2">  <button> 
                            $
                        </button> </div>
                        <div onClick={() => setamount("$$")} className=" border-1 px-3 py-1 hover:bg-blue-200 hover:font-bold border-gray-300 rounded w-26 inline-block rounded-xl text-center mt-2" > <button> 
                            $$
                        </button> </div>
                        <div onClick={() => setamount("$$$")} className=" border-1 mt-2 px-3 hover:bg-blue-200 hover:font-bold py-1 border-gray-300 rounded w-26 mr-2 inline-block rounded-xl text-center mt-2"> <button> 
                            $$$
                        </button> </div>
                        <div onClick={() => setamount("$$$$")} className=" border-1 px-3 py-1 hover:bg-blue-200 hover:font-bold border-gray-300 rounded w-26 inline-block rounded-xl text-center mt-2" > <button> 
                            $$$$
                        </button> </div>
                    </div> 
                    
                </div>

                <div onClick={() =>{
                    setopen("Open Now") }}>
                    <p className='flex bg-green-500 text-white items-center gap-2 text-gray text-center w-30 mt-3 hover:scale-105 px-2 py-0.5 rounded-lg'>
                     <span><FaRegClock className=" display : inline-block " /> Open Now </span>
                    </p>
                </div>

                <div onClick={() =>{
                    setverify("Verified") }} 
                className='px-1 rounded-lg text-white bg-blue-700 w-24 text-md mr-44 w-30 mt-2 hover:scale-105'>
                    <div className=" display : inline-block "> <MdOutlineVerified  className =" display : inline-block "/> Verified </div>  
                   </div>
                
            </div>

            {  list ?
                
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {carddata
                   .filter(item =>
                          (categories === "ALL" || item.categories === categories) &&
                          (amount === "ALL" || item.amount === amount) && (open === "ALL" || item.status === open)
                        && (verify === "ALL" || item.verify === verify) && (star === "ALL" || Number(item.star) >= Number(star)))
                   .map(item => (
                         <div >
                          <SearchPageRow1 key={item.id} images={item} />
                          </div>)) }                      
            </div> 

              :

            <div className="flex lg:flex-col gap-4 ">
               { carddata
                   .filter(item =>
                          (categories === "ALL" || item.categories === categories) &&
                          (amount === "ALL" || item.amount === amount) && (open === "ALL" || item.status === open)
                        && (verify === "ALL" || item.verify === verify) && (star === "ALL" || Number(item.star) >= Number(star)))
                   .map(item => (
                         <div >
                          <SearchList key={item.id} images={item} />
                          </div>))      }               
            </div> }
         </div>
     </div>
    );
}

export default SearchPage;