import Hero from "@/pages/Explore Places/Placesoverviewpage/component/Hero";
import Card from "@/pages/Explore Places/Placesoverviewpage/component/Card";
import Img2 from "@/assets/PlacesOverviewImage/daylight.jpg";
import Img3 from "@/assets/PlacesOverviewImage/mountain.jpg";
import { CiMap } from "react-icons/ci";

const PlacesOverviewPage = () => {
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
      id: 6,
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
  ];

  return (
    <div>
      <Hero />

      <div className="flex justify-between md:mx-12 mx-2">
        <h2 className="text-2xl font-bold">6 Places found</h2>
        <button className="text-sm rounded-xl border p-2 font-semibold hover:bg-sky-200">
          <CiMap className="inline mx-1" />
          Map View
        </button>
      </div>

      <div className="md:grid grid-cols-3">
        {places.map((place) => (
          <Card key={place.id} data={place} />
        ))}
      </div>
    </div>
  );
};

export default PlacesOverviewPage;
