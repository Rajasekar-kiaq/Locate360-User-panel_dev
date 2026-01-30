import React from "react";
import { useNavigate } from "react-router-dom";
import pizza from "@/assets/RestaurantsServiceCategory/pizza.jpeg";
import {
  FaStar,
  FaArrowTrendUp,
  FaRegHeart,
  FaUserGroup,
} from "react-icons/fa6";
import { MdOutlineVerified } from "react-icons/md";
import { BsStars } from "react-icons/bs";
import { GoClock } from "react-icons/go";
import { GrLocation, GrLocationPin } from "react-icons/gr";
import { LuPhone } from "react-icons/lu";
import { TfiMedallAlt } from "react-icons/tfi";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { routePath } from "@/routes/routePath";

const RestaurantBusinessCard = ({ search, filterRating, filterPrice, view }) => {
  const navigate = useNavigate();

  const datas = [
    {
      id: 1,
      title: "The Grand",
      location: "123 Main Street, Downtown",
      image: pizza,
      featured: true,
      rating: 4.5,
      views: "234",
      content: "Popular choice",
      icon: <FaArrowTrendUp />,
      desc: "Fine dining experience with authentic Indian cuisine",
      km: "1.2 km",
      price: "$$$",
      textColor: "text-green-500",
    },
    {
      id: 2,
      title: "Pizza Paradise",
      location: "45 College Street",
      image: pizza,
      featured: true,
      rating: 4.7,
      views: "567",
      content: "Quick response",
      icon: <AiOutlineThunderbolt />,
      desc: "Authentic wood-fired pizzas",
      km: "2.3 km",
      price: "$$$$",
      textColor: "text-orange-500",
    },
    {
      id: 3,
      title: "Sushi Master",
      location: "Harbor View",
      image: pizza,
      featured: false,
      rating: 4.0,
      views: "423",
      content: "21 people viewed today",
      icon: <FaUserGroup />,
      desc: "Premium Japanese sushi",
      km: "3.5 km",
      price: "$",
      textColor: "text-blue-500",
    },
    {
      id: 3,
      title: "Sushi Master",
      location: "Harbor View",
      image: pizza,
      featured: false,
      rating: 4.0,
      views: "423",
      content: "21 people viewed today",
      icon: <FaUserGroup />,
      desc: "Premium Japanese sushi",
      km: "3.5 km",
      price: "$",
      textColor: "text-blue-500",
    }
  ];

  const filteredData = datas.filter((item) => {
    if (search?.input) {
      const val = search.input.toLowerCase();
      if (
        !item.title.toLowerCase().includes(val) &&
        !item.location.toLowerCase().includes(val)
      )
        return false;
    }
    if (filterRating && item.rating < filterRating) return false;
    if (filterPrice && item.price.length < filterPrice.length) return false;
    return true;
  });

  return (
    <div className="w-[full] flex overflow-x-auto">
      <div 
        className={`grid gap-5 min-w-[900px] sm:min-w-full
        ${view === "grid"
          ? "lg:grid-cols-3 md:grid-cols-2 grid-cols-1"
          : "grid-cols-1 xl:w-[1000px] lg:w-[750px] md:w-[500px]"}
        `}
      >
        {filteredData.length ? (
          filteredData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md hover:-translate-y-1 transition"
            >
              {/* IMAGE */}
              <div
                className="h-48 bg-cover bg-center rounded-t-xl cursor-pointer"
                style={{ backgroundImage: `url(${item.image})` }}
                onClick={() =>
                  navigate(`${routePath.app.restaurentservicecategory}/${item.id}`)
                }
              >
                <div className="flex justify-between p-3 text-xs">
                  {item.featured && (
                    <span className="flex items-center gap-1 bg-amber-400 px-2 py-1 rounded text-white">
                      <BsStars /> Featured
                    </span>
                  )}
                  <span className="bg-green-500 px-2 py-1 rounded text-white flex items-center gap-1">
                    <GoClock /> Open
                  </span>
                </div>
              </div>

              {/* BODY */}
              <div className="p-4 space-y-3">
                <div className="flex justify-between">
                  <h2 className="font-bold text-lg">{item.title}</h2>
                  <span className="text-xs bg-gray-200 px-2 rounded">
                    Restaurant
                  </span>
                </div>

                <div className="flex items-center gap-3 bg-gray-100 p-2 rounded">
                  <span className="bg-blue-900 text-white px-2 rounded">
                    {item.rating}
                  </span>
                  <FaStar className="text-yellow-400" />
                  <span className="text-xs">{item.views} reviews</span>
                </div>

                <p
                  className={`flex items-center gap-2 text-sm ${item.textColor}`}
                >
                  {item.icon} {item.content}
                </p>

                <p className="text-sm text-gray-500 line-clamp-2 h-[40px]">
                  {item.desc}
                </p>

                <div className="text-sm text-gray-500 space-y-1">
                  <div className="flex items-center gap-1">
                    <GrLocation /> {item.location}
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-1">
                      <GrLocationPin /> {item.km}
                    </span>
                    <span className="font-bold text-orange-500">
                      {item.price}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button className="flex-1 border rounded-lg py-2 flex justify-center gap-2">
                    <LuPhone /> Call
                  </button>
                  <button className="flex-1 bg-orange-500 text-white rounded-lg py-2">
                    Availability
                  </button>
                </div>

                <div className="text-green-600 bg-green-100 text-sm p-2 rounded text-center flex justify-center gap-2">
                  <MdOutlineVerified /> Verified Business
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20">
            <FaRegHeart className="text-4xl mx-auto mb-3" />
            <p className="text-xl">No Restaurant found</p>
            <p className="text-sm text-gray-500">
              Try adjusting your filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantBusinessCard;