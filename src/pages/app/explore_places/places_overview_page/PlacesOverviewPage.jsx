import Hero from "@/components/places_overview_page/Hero";
import Card from "@/components/places_overview_page/Card";
import Img2 from "@/assets/places_overview_image/day_light.jpg";
import Img3 from "@/assets/places_overview_image/mountain.jpg";
import { CiMap } from "react-icons/ci";
import { useState } from "react";
import Navbar from "@/components/places_overview_page/Navbar"
import React from "react";
import { IoLocationOutline } from "react-icons/io5";
import { LuBuilding2 } from "react-icons/lu";
import { PiLessThanBold } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

const PlacesOverviewPage = () => {
  const navigate = useNavigate()

  const [activeCategory, setActiveCategory] = useState("All");

  const places = [
    {
      id: 1,
      image: Img2,
      category: "Historical",
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      rating: 4.8,
      reviews: "15,234",
      price: 50,
      distance: "2.5km",
      time: "6:00AM",
    },
    {
      id: 2,
      image: Img3,
      category: "Monument",
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      rating: 4.8,
      reviews: "15,234",
      price: 50,
      distance: "2.5km",
      time: "6:00AM",
    },
    {
      id: 3,
      image: Img2,
      category: "Palace",
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      rating: 4.8,
      reviews: "15,234",
      price: 50,
      distance: "2.5km",
      time: "5:00AM",
    },
    {
      id: 4,
      image: Img3,
      category: "Palace",
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      rating: 4.8,
      reviews: "15,234",
      price: 50,
      distance: "2.5km",
      time: "6:00AM",
    },
    {
      id: 5,
      image: Img2,
      category: "Religious",
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      rating: 4.8,
      reviews: "15,234",
      price: 50,
      distance: "2.5km",
      time: "6:00AM",
    },
    {
      id: 6,
      image: Img3,
      category: "Nature",
      name: "Taj Mahal",
      location: "Agra, Uttar Pradesh",
      rating: 4.8,
      reviews: "15,234",
      price: 50,
      distance: "2.5km",
      time: "6:00AM",
    },
  ];

  let filteredPlaces;

  if (activeCategory === "All") {
    filteredPlaces = places;
  } else {
    filteredPlaces = places.filter(
      (place) => place.category === activeCategory
    );
  }

  return (
    <div className="min-h-screen">
      
          <div>
    <div className='flex items-center justify-between p-3 ml-10'>
    <div className='flex items-center gap-4'>
      <div className='p-1 flex items-center cursor-pointer hover:bg-black hover:text-white rounded-xl' onClick={()=>navigate('/')}>

        <PiLessThanBold className=' text-2xl' /><span className='m-1 text-xl'>Back</span> 
      </div>
        <LuBuilding2 className=' bg-black text-white w-7 h-7 rounded-md p-1 ' /><p className='text-xl font-bold'>Locate 360</p>
    </div>
    <div className='flex'>
      <IoLocationOutline className='m-2 w-5 h-5'/><p className='m-1 md:mr-10'>Mumbai, Maharashtra Edit</p>      
    </div>
    </div>
    </div>
      <Hero />

      <div className="md:mx-9 mt-5">
  {["All", "Historical", "Monument", "Palace", "Religious", "Nature"].map(
    (category) => (
      <button
        key={category}
        onClick={() => {
          setActiveCategory(category);
        }}
        className={`m-2 p-2 rounded-2xl border border-gray-300 cursor-pointer
        ${activeCategory === category ? "bg-black text-white" : ""}`}
      >
        {category === "All" ? "All Places" : category}
      </button>
    )
  )}
</div>


      {/* <hr className="md:m-10 " /> */}

      <div className="flex justify-between md:mx-12 mx-2 relative py-4">
        <h2 className="text-2xl font-bold">
          {filteredPlaces.length} Places Found
        </h2>
        <div className="absolute right-0">

        <button className="text-sm rounded-xl border p-2 cursor-pointer font-semibold hover:bg-sky-200 ">
          <CiMap className="inline mx-1" />
          Map View
        </button>
        </div>
      </div>

      <div className="md:grid grid-cols-3 px-8 pb-6">
        {filteredPlaces.map((place) => (
          <Card key={place.id} data={place} />
        ))}
      </div>
    </div>
  );
};

export default PlacesOverviewPage;