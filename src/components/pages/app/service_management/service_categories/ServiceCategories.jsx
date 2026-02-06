import { routePath } from "@/routes/routePath";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ServiceCategories = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleClick = (category) => {
    navigate(`${routePath.app.dashboard}`, {
      state: { category },
    });
  };

  const popularCategories = [
    { title: "Restaurants", count: "15,420", img: "/category-icons/rest.jpg" },
    { title: "Hotels", count: "8,932", img: "/category-icons/hotel.jpg" },
    { title: "Home Services", count: "12,341", img: "/category-icons/home.jpg" },
    { title: "Contractors", count: "7,654", img: "/category-icons/Contractors.jpg" },
    { title: "Auto Services", count: "9,821", img: "/category-icons/Auto Services.jpg" },
    { title: "Beauty & Spa", count: "11,234", img: "/category-icons/Beauty & Spa.jpg" },
    { title: "Shopping", count: "18,765", img: "/category-icons/Shopping.jpg" },
    { title: "Education", count: "6,543", img: "/category-icons/Education.jpg" },
  ];

  const allCategories = [
    { icon: "/category-icons/restaurants.png", title: "Restaurants", count: "15,420", bg: "bg-red-500" },
    { icon: "/category-icons/resturent.png", title: "Hotels", count: "8,932", bg: "bg-blue-500" },
    { icon: "/category-icons/home.png", title: "Home Services", count: "12,341", bg: "bg-green-500" },
    { icon: "/category-icons/contractors.png", title: "Contractors", count: "7,654", bg: "bg-orange-500" },
    { icon: "/category-icons/auto.png", title: "Auto Services", count: "9,821", bg: "bg-purple-500" },
    { icon: "/category-icons/beauty.png", title: "Beauty & Spa", count: "11,234", bg: "bg-pink-500" },
    { icon: "/category-icons/shopping.png", title: "Shopping", count: "18,765", bg: "bg-yellow-500" },
    { icon: "/category-icons/education.png", title: "Education", count: "6,543", bg: "bg-amber-500" },
    { icon: "/category-icons/health.png", title: "Health & Medical", count: "11,345", bg: "bg-cyan-500" },
    { icon: "/category-icons/realestate.png", title: "Real Estate", count: "8,432", bg: "bg-lime-500" },
    { icon: "/category-icons/event.png", title: "Event Services", count: "4,371", bg: "bg-teal-500" },
    { icon: "/category-icons/pet.png", title: "Pet Services", count: "3,210", bg: "bg-rose-500" },
    { icon: "/category-icons/legal.png", title: "Legal Services", count: "2,987", bg: "bg-indigo-500" },
    { icon: "/category-icons/finance.png", title: "Financial", count: "4,657", bg: "bg-fuchsia-500" },
    { icon: "/category-icons/fitness.png", title: "Fitness", count: "5,879", bg: "bg-emerald-500" },
    { icon: "/category-icons/entertainment.png", title: "Entertainment", count: "6,789", bg: "bg-violet-500" },
  ];

  const filteredAll = allCategories.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-100 text-gray-800">
      <section
        className="relative h-[420px] bg-cover bg-center"
        style={{ backgroundImage: "url('/category-icons/header.jpg')" }}  >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
          <h1 className="text-4xl font-bold text-center leading-tight">
            Browse All <br /> Service Categories
          </h1>
          <p className="mt-3 text-sm opacity-90 max-w-xl text-center">
            Find the perfect service provider from our comprehensive list
          </p>
          <div className="w-full max-w-xl mt-6">
            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white w-full px-5 py-3 rounded-full shadow-md outline-none text-gray-700"  />
          </div>
        </div>
      </section>

      <section className="px-8 mt-10">
        <h2 className="text-xl font-semibold mb-5">⭐ Most Popular</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularCategories.map((item, index) => (
            <div
              key={index}
              onClick={() => handleClick(item)}
              className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer"  >
              <img src={item.img} alt={item.title} className="h-40 w-full object-cover" />
              <div className="p-4">
                <p className="font-semibold">{item.title}</p>
                <p className="text-gray-500 text-sm">{item.count} listings</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-8 mt-14">
        <h2 className="text-xl font-semibold mb-6">
          All Categories ({filteredAll.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredAll.map((item, index) => (
            <div
              key={index}
              onClick={() => handleClick(item)}
              className="flex items-center gap-3 bg-white shadow-md rounded-xl p-3 cursor-pointer hover:bg-gray-50 transition"  >
              <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center`}>
                <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain" />
              </div>
              <div>
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="text-xs text-gray-500">{item.count} businesses</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-black text-white py-16 mt-20 text-center">
        <h2 className="text-2xl font-semibold mb-2">
          Can't Find What You're Looking For?
        </h2>
        <p className="mb-6 opacity-80">
          Let us know and we'll help you find the right service provider
        </p>
        <button
          onClick={() => handleClick(null)}
          className="bg-white text-black px-6 py-3 rounded-full shadow hover:bg-gray-200 transition" >
          Contact Support →
        </button>
      </section>
    </div>
  );
};

export default ServiceCategories;
