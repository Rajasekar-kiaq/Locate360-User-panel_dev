import React, { useContext, useState } from 'react'
import { CiSearch } from "react-icons/ci"
import { CiLocationOn } from "react-icons/ci";
import { FaRegFile } from "react-icons/fa";
import { LuArrowDownUp } from "react-icons/lu";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { TfiMenuAlt } from "react-icons/tfi";
import { CgMenuGridO } from "react-icons/cg";
import HeroSection from "../../../../components/restaurant_category/HeroBanner";
import Filters from "../../../../components/restaurant_category/Filter"
import { IoIosMenu } from "react-icons/io";
import AllBuisnessCard from "../../../../components/restaurant_category/AllBuisnessCard"
import Hotels from '../../../../components/restaurant_category/Hotels';
import HomeService from '../../../../components/restaurant_category/HomeService';
import Contractors from '../../../../components/restaurant_category/Contractors';
import Beauty from '../../../../components/restaurant_category/Beauty&spa';
import AutoServices from '../../../../components/restaurant_category/AutoServices';
import { RxCross2 } from "react-icons/rx";
import {  RestaurantContext} from './RestaurantContext';



const Restuarant = () => {
    const{category,setCategory,search,setSearch}=useContext(RestaurantContext)
    console.log(RestaurantContext)
       // const [category, setCategory] = useState("Restaurants")
    //const [minRating, setMinRating] = useState("")
    //const [minPrice, setMinPrice] = useState("")
    //const [search, setSearch] = useState("")
    const [icon, setIcon] = useState("")
    const [grid, setGrid] = useState("")


    return (
        <div className=' min-h-screen bg-white-700 px-10'>

            <div className='flex items-center justify-between w-[90%] mx-auto mt-7 gap-2 mb-3'>
                <div className='flex items-center gap-1'>
                    <span className='text-2xl w-10 h-10 flex items-center 
                justify-center rounded-full bg-gray-500 text-white'><FaRegFile /></span>
                    <h1 className='font-bold text-2xl  text-gray-400'
                    >Locate360</h1></div>
                <div className=' flex items-center border border-gray-400
            justify-between p-2  w-[60%] mx-auto rounded-e-xl'>
                    <div>
                        <button className=''>
                            <input type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder='What are you looking For ?'

                                className='w-full outline-0' />
                        </button>
                    </div>
                    <span
                        onClick={() => setIcon(search)}
                        className='text-2xl font-bold  '><CiSearch /></span>

                </div>


            </div>




            <div className='mt-5'>
                <HeroSection />
            </div>

            <div className="w-full flex justify-end mt-5 gap-2">
                <p className='flex items-center gap-2 bg-white rounded-2xl
                 py-2 px-3 border border-black shadow'
                >
                    <span className='ml-2 '><LuArrowDownUp /></span>


                    <span>Most Relevant</span>

                    <button><MdOutlineKeyboardArrowDown /></button>



                </p>
                <p className='flex items-center gap-3 bg-gray-200 rounded-2xl
                 py-2 px-4 border border-black shadow'>
                    <span className='font-bold text-2xl '
                        onClick={() => setGrid("grid")}
                    ><CgMenuGridO /></span>
                    <span className='bg-white w-7 h-7 rounded-md'
                        onClick={() => setGrid("list")}></span>
                </p>
            </div>

            <div className={` cursor-pointer xl:ml-97 lg:ml-77 ml-55 mb-3   
                      ${category === "Restaurants" ? "visible" : "hidden"}`}>
                <p
                    className='font-bold flex  xl:w-[22%] lg:w-[22%] md:w-[25%] max-md:w-[40%] items-center justify-around gap-1 bg-gray-400 rounded-2xl text-white  px-2 py-1 text-center '>Restaurant
                     <span onClick={() => setCategory("")}
                    className='text-2xl font-bold'><RxCross2 /></span></p>
               
            </div>

            <div className='flex -mt-5  gap-3  '>
                <div className='md:w-[30%] lg:w-[30%] mt-3 '>
                   

                   
                    <Filters
                        // category={category}
                        // setCategory={setCategory}
                        // minRating={minRating}
                        // setMinRating={setMinRating}
                        // setMinPrice={setMinPrice}
                    />
                </div >
                <div>


                    <div className="mt-5 w-full  md:w-full  xl:w-[145%] mx-auto">

                        {category === "Restaurants" && (
                            <AllBuisnessCard
                               // minRating={minRating}
                               // search={search}
                                icon={icon}
                                //minPrice={minPrice}
                                grid={grid}
                            />
                        )}
                    </div>

                    {/* <div className=' mt-5 '>
                        {category === "Hotels" && <Hotels />}
                    </div>

                    <div>
                        {category === "Home Service" && <HomeService />}
                    </div>


                    <div>
                        {category === "Contractors" && <Contractors />}
                    </div>

                    <div>
                        {category === "Auto Service" && <AutoServices />}
                    </div>

                    <div>
                        {category === "Beauty & Spa" && <Beauty />}
                    </div> */}

                </div>
            </div>



        </div>
    )
}
export default Restuarant

