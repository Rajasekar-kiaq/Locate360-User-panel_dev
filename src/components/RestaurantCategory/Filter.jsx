import { RestaurantContextProvider } from "@/pages/app/Service Management/Restuarant Category/RestaurantContext";
import { CiFilter } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa";
import { GoVerified } from "react-icons/go";
import { } from "react-router-dom";
import { RestaurantContext } from "@/pages/app/Service Management/Restuarant Category/RestaurantContext";
import { useContext } from "react";


const Filters = () => {

    const {category,setCategory,setMinRating,setMinPrice} =useContext(RestaurantContext)
    const handleClick = (title) => {
        if (category === title) {
            setCategory('')
        }
        else {
            setCategory(title)
        }
    }



    const handleClearclick = () => {
        setMinRating("")
        setMinPrice("")
    }

    const Categories = [{
        title: "Restaurants",
        price: 15420
    },
    {
        title: "Hotels",
        price: 8932
    },
    {
        title: "Home Service",
        price: 12341
    },
    {
        title: "Contractors",
        price: 7854
    }, {
        title: "Auto Service",
        price: 9821
    },
    {
        title: "Beauty & Spa",
        price: 11234
    }]

    const ratings = [{
        title: "4.5+",
        Number: 4.5
    },
    {
        title: "4+",
        Number: 4
    },
    {
        title: "3.5+",
        Number: 3.5
    }, {
        title: "3+",
        Number: 3
    }]

    const price = [{
        title: "$",
        Number: 1
    },
    {
        title: "$$",
        Number: 2
    },
    {
        title: "$$$",
        Number: 3
    },
    {
        title: "$$$$",
        Number: 4
    }]

    return (
        <>
            <div className=" mt-4 p-4 shadow-lg rounded-2xl bg-white w-full  ">
                <div className=" lg:ml-5 flex gap-2 items-center">
                    <span className="font-bold  text-2xl"><CiFilter /></span>

                    <h1 className=" font-bold text-2xl">Filters</h1>
                    <button className="px-3 py-2 rounded bg-white lg:ml-15 xl:ml-35  font-bold 
                cursor-pointer "
                        onClick={handleClearclick}>Clear All</button>

                </div >
                <h2 className="mt-4 lg:ml-5 font-bold">Categories</h2>
                <div className="mt-4 lg:ml-5  ">

                    <form action="">

                        {Categories.map((items, index) => {
                            return (
                                <div key={index}>
                                    <div className="flex items-center justify-between   mt-4 "
                                    >
                                        <div className="flex items-center ">
                                            <input className="size-5  " type="radio"
                                                id="title"
                                                checked={category === items.title}
                                                onChange={() => handleClick(items.title)}
                                            />
                                            <label htmlFor={items.title} className="lg:ml-4 md:ml-2 ">{items.title}</label>
                                        </div>
                                        <p className="- md:ml-2">{items.price}</p>
                                    </div>

                                </div>

                            )
                        })
                        }
                    </form>
                </div>


                <h2 className="mt-20 ml-5 font-bold">Minimum Rating</h2>


                {
                    ratings.map((items, index) => {
                        return (
                            <div key={index}>
                                <div className="mt-3 ml-4 p-4 w-[90%] mx-auto rounded-2xl shadow-lg bg-gray-100">

                                    <div className="flex relative"
                                        onClick={() => setMinRating(items.Number)}>
                                        <span>⭐</span>
                                        <p className="ml-5 text-l font-bold absolute left-5">{items.title}</p>


                                    </div>
                                </div>
                            </div>
                        )
                    })
                }




                <h2 className="mt-20 ml-5 font-bold">Price Range</h2>
                <div className="mt-3 ml-5 grid grid-cols-2">

                    {
                        price.map((items, index) => {
                            return (
                                <div key={index}>

                                    <button className="rounded-2xl border-1 lg:w-20 md:w-12 p-2 mt-2 border-gray-300 cursor-pointer "
                                        onClick={() => setMinPrice(items.Number)}>{items.title}</button>
                                </div>
                            )
                        })
                    }



                </div>




                <div className="mt-20 ml-5 flex items-center">
                    <span className="text-green-600 "><FaRegClock /></span>
                    <h1 className=" ml-3  text-l font-bold">Open Now</h1>
                </div>

                <div className="mt-4 ml-5 flex items-center">

                    <span className="text-blue-700"><GoVerified /></span>
                    <h1 className=" ml-3 text-l font-bold">Verified Only</h1>
                </div>

            </div>

        </>
    )
}

export default Filters;