import React, { use } from "react";
import { useNavigate } from "react-router-dom";

export const RestaurantBusinessCard = () => {

  const navigate = useNavigate();
  const carddata = [
    {
      image:
        "https://content.jdmagicbox.com/v2/comp/chennai/n3/044pxx44.xx44.180214190027.w9n3/catalogue/ovenstory-pizza-anna-nagar-west-chennai-pizza-delivery-services-ygn0i9w04i.jpg",
      title: "Pizza Paradies",
      discount: true,
      percentage: "18%",
      featured: true,
      rating: "4.7",
      views: "567",
      contenticon: <i class="ri-flashlight-line"></i>,
      content: "Quick response time",
      contenticoncolor: "text-yellow-500",
      desc: "Authentic wood-fired pizza and italian delicies food.",
      location: "45 College Street, University Dist",
      km: "2.3km",
      price: "$$$",
    },
    {
      image:
        "https://yujinizakaya.com.sg/wp-content/uploads/2025/06/japanese-california-sushi-roll-recipe-1749130724.jpg",
      title: "Sushi Master",
      discount: false,
      percentage: "18%",
      featured: false,
      rating: "4.9",
      views: "423",
      contenticon: <i class="ri-flashlight-line"></i>,
      content: "20 People viewed this today",
      contenticoncolor: "text-blue-700",
      desc: " Premium Japanese sushi ans sashimi by expert chefs.",
      location: "789 Harber View, Waferfro",
      km: "3.5km",
      price: "$$$$",
    },
    {
      image:
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/03/44/26/mocha-guwahati.jpg?w=900&h=500&s=1",
      title: "Cafe Mocha",
      discount: false,
      percentage: "18%",
      featured: false,
      rating: "4.6",
      views: "891",
      contenticon: <i class="ri-flashlight-line"></i>,
      content: "Popular Choice",
      contenticoncolor: "text-green-500",
      desc: "Cozy cofee shop with artisanbrews and fresh pastries.",
      location: "22 Park Lane, Arts Distr",
      km: "0.8 km",
      price: "$",
    }
  ];

  return (
    <>
      <div className="lg:grid lg:grid-cols-3 md:grid md:grid-cols-2 gap-5 mt-4">
        {carddata.map((item, index) => (
          <div className="rounded-xl shadow-md bg-white overflow-hidden">
            <div
              style={{ backgroundImage: `url(${item.image})` }}
              className="bg-cover h-55 cursor-pointer "
              onClick={() => navigate("")}
            >
              <div className="w-[95%] mx-auto flex justify-between items-center text-xs">
                <div className="m-3">
                  <p
                    className={`${
                      item.featured ? "visible" : "hidden"
                    } mb-2  bg-linear-to-r from-amber-300  to-amber-500/50 rounded-lg  text-center px-2 py-0.5 flex items-center`}
                  >
                    <span>
                      <i class="ri-bard-line"></i>
                    </span>
                    <span>Featured</span>
                  </p>
                  <p className="flex items-center space-x-1 text-center px-2 py-0.5  bg-blue-500 text-white text-xs  rounded-lg">
                    <i class="ri-verified-badge-line"></i>
                    <span>verified</span>
                  </p>
                </div>
                <div>
                  <p className="bg-green-500 flex items-center gap-2 text-white text-center px-2 py-0.5 rounded-lg">
                    <span>
                      <i class="ri-timer-2-line"></i>
                    </span>
                    <span>Open Now</span>
                  </p>
                </div>
              </div>
              <div className="flex justify-end mr-5">
                <p
                  className={`${
                    item.discount ? "visible" : "hidden"
                  } bg-red-600 h-10 w-10 text-center bg-fill rounded-lg text-white  text-xs`}
                >
                  <span className="block opacity-70 ">Save</span>
                  <span className="block ">{item.percentage}</span>
                </p>
              </div>
            </div>
            <div className="w-[90%] mx-auto">
              <div className="flex justify-between items-center mt-6 ">
                <h2 className="font-bold text-xl">{item.title}</h2>
                <p className="bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs">
                  Restaurants
                </p>
              </div>
              <div className="flex justify-between bg-gray-100 py-1 px-2 rounded-lg items-center">
                <div className="flex justify-between items-center gap-1.5">
                  <p
                    className="bg-blue-950  px-3 py-1 text-white  rounded-lg text-sm cursor-pointer"
                    onClick={() => navigate("")}
                  >
                    {item.rating}
                  </p>

                  <p className="text-xs">
                    <span className="flex items-center gap-0.5 text-lg pt-2">
                      <span className="flex items-center gap-0.5 text-yellow-300">
                        <i class="ri-star-fill"></i>
                        <i class="ri-star-fill"></i>
                        <i class="ri-star-fill"></i>
                        <i class="ri-star-fill"></i>
                      </span>
                      <span className="text-gray-300">
                        <i class="ri-star-fill"></i>
                      </span>
                    </span>

                    <span className="block">{item.views}</span>
                    <span className="block">reviews</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs p-1 bg-green-300/60 gap-1 px-2 py-0.5 flex justify-center items-center  text-green-700 rounded-xl">
                    <span>
                      <i class="ri-award-line"></i>
                    </span>
                    <span>Excellent</span>
                  </p>
                </div>
              </div>
              <div>
                <div>
                  <p
                    className={`${item.contenticoncolor} my-3 flex items-center gap-1.5 text-sm`}
                  >
                    <span>{item.contenticon}</span>
                    <span>{item.content}</span>
                  </p>
                </div>

                <div className="text-gray-400 text-sm">
                  <p className="mb-4">{item.desc}</p>
                  <div>
                    <div className="flex  items-center gap-1">
                      <span className="text-orange-600">
                        <i class="ri-map-pin-line"></i>
                      </span>
                      <span>{item.location}</span>
                    </div>
                    <div className="flex justify-between  items-center">
                      <div className="flex  items-center gap-1">
                        <span className="text-red-500">
                          <i class="ri-map-pin-range-fill"></i>
                        </span>

                        <span>{item.km}</span>
                      </div>
                      <span className="text-orange-500 font-bold">
                        {item.price}
                      </span>
                    </div>
                    <p className="border-b shadow-2xl border-gray-300 m-4"></p>
                  </div>
                </div>
              </div>

              <div className="flex mb-4 gap-x-3 w-full md:text-sm lg:text-md">
                <div
                  className="flex items-center justify-center gap-x-1.5 flex-1 bg-white text-sm font-semibold px-5 py-2 border-2 border-gray-200 rounded-xl cursor-pointer"
                  onClick={() => navigate("")}
                >
                  <button>Call</button>
                </div>

                <div
                  className=" flex-1 text-white bg-orange-500 px-5 py-2 border-2 border-gray-200 rounded-xl cursor-pointer"
                  onClick={() => navigate("")}
                >
                  <button>See Availability</button>
                </div>
              </div>
              <div className="text-green-500  bg-green-300/40 p-1.5 mb-2 rounded-lg text-sm  text-center">
                <p className="flex items-center justify-center ">
                  <span>
                    <i class="ri-verified-badge-line"></i>
                  </span>
                  <span> Verified Business . Secure Booking</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
