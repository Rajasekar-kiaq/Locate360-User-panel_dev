import React, { useState } from "react";
import { FaBuilding } from "react-icons/fa";
import Imgh from "@assets/SearchPageImg/imgh.jpg";
import SearchPageRow1 from "@/components/SearchPage/SearchPGRow1";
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
import SearchList from "../../../../components/SearchPage/SearchList";
import { CiGrid41 } from "react-icons/ci";


const SearchPage = () => {
    const navigate = useNavigate();
    const [carddata, setcarddata] = useState([
        {
            id: 1,
            img: Img1,
            name: "The Grand",
            star: 4.5,
            reviews: 234,
            opinion: "Popular Choice",
            info: " Fine Dining experience with Authentic cuisine and ambiance",
            location: "123 Main Street, Downtown ",
            km: " 1.2",
            amount: "$$$",
            categories: "Restaurants",
            status: "Open Now"

        },
        {
            id: 2,
            img: Img2,
            name: "Pizza Paradize",
            star: 3.1,
            reviews: 567,
            opinion: "Quick Response Time",
            info: "Authentic wood-fired pizzas and Italian delicacies.",
            location: "45 college street University District",
            km: "2.3",
            amount: "$$",
            categories: "Hotels",
            status: "Open Now"

        },
        {
            id: 3,
            img: Img3,
            name: "Suschi Master ",
            star: 4.9,
            reviews: 423,
            opinion: "People Viewed this Today",
            info: " Premium Japanese Sushi and Shashmi by Experts Chefs ",
            location: "789 Harbour View, Waterfro ",
            km: " 3.5",
            amount: "$$$$",
            categories: "Homeservices",
            status: ""

        },
        {
            id: 4,
            img: Img4,
            name: "Caffe Mocha ",
            star: 4.6,
            reviews: 891,
            opinion: "Popular Choice",
            info: " Cozy coffee shop with artisan brews and fresh pasteries.",
            location: "22 Park Lane, Artis Distr",
            km: "0.8",
            amount: "$",
            categories: "Contractors",
            status: "",
            verify: "Verified"

        },
        {
            id: 5,
            img: Img2,
            name: " Luxury Stay Hotel ",
            star: 2.1,
            reviews: 456,
            opinion: "Quick Response Time",
            info: "Premium Hotel with world-class amentis and exceptional service .",
            location: "456 park Avenue, City Cen ",
            km: "2.5",
            amount: "$$$$",
            categories: "AutoServices",
            status: ""

        },
        {
            id: 6,
            img: Img1,
            name: "Budget In Express",
            star: 3.2,
            reviews: 234,
            opinion: "Quick Response Time",
            info: "comfortable and affordable accomodation for Travelers",
            location: "890 High 101, Bussiness distr",
            km: "5.2",
            amount: "$$",
            categories: "Beauty & SPA",
            status: "Open Now",
            verify: "Verified"

        }

    ]
    )

    const FILTER_CONFIG = {
        categories: [
            "Restaurants",
            "Hotels",
            "Homeservices",
            "Contractors",
            "AutoServices",
            "Beauty & SPA",
        ],
        ratings: [4.5, 4, 3.5, 3],
        prices: ["$", "$$", "$$$", "$$$$"],
    };


    const [filters, setFilters] = useState({
        category: "ALL",
        minStar: 0,
        amount: "ALL",
        open: false,
        verified: false,
    });

    const filteredData = carddata.filter(item => {
        const conditions = [];

        if (filters.category !== "ALL") {
            conditions.push(item.categories === filters.category);
        }

        if (filters.amount !== "ALL") {
            conditions.push(item.amount === filters.amount);
        }

        if (filters.minStar > 0) {
            conditions.push(item.star >= filters.minStar);
        }

        if (filters.open) {
            conditions.push(item.status === "Open Now");
        }

        if (filters.verified) {
            conditions.push(item.verify === "Verified");
        }


        if (conditions.length === 0) return true;


        return conditions.some(Boolean);
    });

    const updateFilter = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
        }));
    };

    const [list, setlist] = useState(true);

    const HandleList = () => {
        setlist(!list);
    }


    return (

        <div>
            <div
                className="h-90 bg-cover bg-center flex flex-col justify-center px-6 text-white"
                style={{ backgroundImage: `url(${Imgh})` }}>
                <div onClick={() => navigate("/")} className="ml-15"><p className=" text-semibold text-xl opacity-90">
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

                <div onClick={() => HandleList()} className=" border-1 border-gray-200 px-4 mt-3 ml-1 mr-1 rounded-lg py-1 bg-gray-300 mr-5 ">
                    {/* <div className=" bg-white px-2 py-1 mr-2 w-4 h-4 rounded-xl display : inline-block ">  </div> */}

                    {
                        list ?
                            <CiGrid41 className=" display : inline-block  text-xl font-bold w-6 h-6 mb-1" /> :
                            <TfiMenuAlt className=" display : inline-block  text-xl font-bold w-6 h-6 mb-1" />
                    }

                </div>

            </div>


            <div className="flex flex-row justify-start ">
                <div className=" w-50 border-1 border-gray-300 mr-4 px-4 mt-4 rounded-sm lg:w-70">
                    <div className="flex flex-row justify-between mt-4">

                        <div>
                            <LiaFilterSolid className="inline-block font-bold text-xl " /> <p className=" display : inline-block font-bold text-xl">Filters  </p>
                        </div>


                    </div>
                    <div>
                        <p className=" font-semibold mt-2 "> Categories </p>
                        <div>
                            <div>
                                {FILTER_CONFIG.categories.map(cat => (
                                    <div key={cat} className="hover:font-bold">
                                        <input
                                            type="radio"
                                            name="cat"
                                            checked={filters.category === cat}
                                            onChange={() => updateFilter("category", cat)}
                                        />
                                        <label className="ml-2">{cat}</label>
                                    </div>
                                ))}


                                <div className="hover:font-bold">
                                    <input
                                        type="radio"
                                        name="cat"
                                        checked={filters.category === "ALL"}
                                        onChange={() => updateFilter("category", "ALL")}
                                    />
                                    <label className="ml-2">All</label>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div>
                        <p className=" font-semibold mt-2"> Minimum Ratings </p>
                        <div>
                            <div>
                                {FILTER_CONFIG.ratings.map(rate => (
                                    <div
                                        key={rate}
                                        className="hover:font-bold cursor-pointer"
                                        onClick={() => updateFilter("minStar", rate)}
                                    >
                                        <FaStar className="inline text-yellow-400" /> {rate}+
                                    </div>
                                ))}
                            </div>


                        </div>
                    </div>
                    <div>
                        <p className="font-semibold mt-2"> Price Range </p>

                        <div className="flex flex-wrap gap-2">
                            {FILTER_CONFIG.prices.map(price => (
                                <button
                                    key={price}
                                    onClick={() => updateFilter("amount", price)}
                                    className={`border px-3 py-1 rounded-xl ${filters.amount === price ? "bg-blue-300 font-bold" : ""
                                        }`}
                                >
                                    {price}
                                </button>
                            ))}
                        </div>

                    </div>

                    <div onClick={() => updateFilter("open", !filters.open)}>
                        <p className={`flex items-center gap-2 px-2 py-1 rounded-lg 
    ${filters.open ? "bg-green-600 text-white" : "bg-gray-200"}`}>
                            <FaRegClock /> Open Now
                        </p>
                    </div>

                    <div onClick={() => updateFilter("verified", !filters.verified)}>
                        <p className={`flex items-center gap-2 px-2 py-1 rounded-lg
    ${filters.verified ? "bg-blue-700 text-white" : "bg-gray-200"}`}>
                            <MdOutlineVerified /> Verified
                        </p>
                    </div>


                </div>


                {list && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredData.map(item => (
                            <SearchPageRow1 key={item.id} images={item} />
                        ))}
                    </div>
                )}

                {!list && (
                    <div className="flex flex-col gap-4">
                        {filteredData.map(item => (
                            <SearchList key={item.id} images={item} />
                        ))}
                    </div>
                )}
                                 
            </div>
        </div>
    );
}

export default SearchPage;