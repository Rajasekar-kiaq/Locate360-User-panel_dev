import Hero from "@/pages/Explore Places/Placesoverviewpage/Hero";
import Card from "@/pages/Explore Places/Placesoverviewpage/Card";
import Img2 from "@/assets/PlacesOverviewImage/daylight.jpg";
import Img3 from "@/assets/PlacesOverviewImage/mountain.jpg";
import { CiMap } from "react-icons/ci";
import { useState } from "react";
import Navbar from "@/pages/Explore Places/Placesoverviewpage/Navbar"

const PlacesOverviewPage = () => {

  // const navigate = useNavigate();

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
    <div>
      
      <Navbar/>
      <Hero />

      <div className="md:mx-10">
  {["All", "Historical", "Monument", "Palace", "Religious", "Nature"].map(
    (category) => (
      <button
        key={category}
        onClick={() => {
          setActiveCategory(category);

          // if (category === "All") {
          //   navigate();
          // } else {
          //   navigate();
          // }
        }}
        className={`m-2 p-2 rounded-2xl border border-gray-300
        ${activeCategory === category ? "bg-black text-white" : ""}`}
      >
        {category === "All" ? "All Places" : category}
      </button>
    )
  )}
</div>


      <hr className="md:m-10 m-4" />

      <div className="flex justify-between md:mx-12 mx-2">
        <h2 className="text-2xl font-bold">
          {filteredPlaces.length} Places Found
        </h2>
        <button className="text-sm rounded-xl border p-2 font-semibold hover:bg-sky-200">
          <CiMap className="inline mx-1" />
          Map View
        </button>
      </div>

      <div className="md:grid grid-cols-3">
        {filteredPlaces.map((place) => (
          <Card key={place.id} data={place} />
        ))}
      </div>
    </div>
  );
};

export default PlacesOverviewPage;
