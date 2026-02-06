import React, { useState } from "react";
import pizza from "@/assets/restaurant_overview_page/hero_banner/pizza.jpg"
import { PiBuildingOffice } from "react-icons/pi";
import { FaGreaterThan } from "react-icons/fa6";
import { } from "react-router-dom";
import { CiStar } from "react-icons/ci";
import { MdOutlineVerified } from "react-icons/md";
import { FaRegStar } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci"
import { CiLocationArrow1 } from "react-icons/ci";
import { CiFileOn } from "react-icons/ci";
import { IoCallOutline } from "react-icons/io5"
import { CiChat1 } from "react-icons/ci";
import pizza1 from "@/assets/ddpage/imaged1.jpg"
import pizza2 from "@/assets/ddpage/imaged2.jpg"
import pizza3 from "@/assets/ddpage/imaged3.jpg"
const HeroBannerSection = ({ category, setCategory, selectedTitle }) => {

  console.log("setCategory", setCategory)
  const [viewPhotos, setViewPhotos] = useState(false)
  console.log(setViewPhotos, "clicked")
  const categories = [{
    id: 0,
    title: 'Send Enquiry',
    icon: <CiLocationArrow1 />,
  },
  {
    id: 1,
    title: 'My Enquiries',
    number: "(1)",
    icon: <CiFileOn />
  },
  {
    id: 2,
    title: 'Call Now',
    icon: <IoCallOutline />
  },
  {
    id: 3,
    title: 'Chat',
    icon: <CiChat1 />
  },
  {
    id: 4,
    title: 'Directions',
    icon: <CiLocationArrow1 />
  },
  {
    id: 5,
    title: 'Book Now',
    icon: <CiFileOn />
  }
  ]

  const viewPhoto = [
    pizza,
    pizza1,
    pizza3,
    pizza2,
    pizza,
    pizza1
  ]

  const handleClick = (title) => {
    if (category === title) {
      return (
        setCategory("")
      )
    } else {
      setCategory(title)
    }
  }



  return (
    <div className="w-full md:640px">
      <div
        className={`${viewPhotos ? "blur-sm" : ''} relative`}

      >
        <img src={pizza} className="w-full h-90 object-cover" />
        <div className="">
          <div className="flex gap-3 items-center absolute lg:left-15 md:left-10 top-25 text-white ">
            <p className="bg-orange-600 p-2 rounded-2xl flex gap-2 items-center"
            ><CiStar /> verified</p>
            <p className="bg-blue-600 p-2 rounded-2xl flex gap-2 items-center"><MdOutlineVerified />featured</p>
            <p className="bg-green-600 p-2 rounded-2xl flex gap-2 items-center"> <MdOutlineVerified />open Now</p>
            <p className="bg-white text-black p-2 rounded-2xl flex gap-2 items-center">Restaurants</p>
          </div>
          <h2 className="text-4xl font-bold absolute lg:left-15 md:left-10 top-37 text-white  ">
            {selectedTitle.title}
          </h2>

          <div >


            <div onClick={() => setViewPhotos(!viewPhotos)}>
              <button className="absolute right-8 top-5 text-black bg-white rounded-2xl p-3 cursor-pointer pr-3 flex items-center  gap-2">
                <p className="text-2xl "><CiFileOn /></p>
                <p
                >View Photos  ({viewPhoto.length}) </p>
              </button>

            </div>


          </div>

          <div className="absolute lg:left-15 md:left-10 top-50 text-white flex items-center gap-15">
            <div className="flex  p-2 gap-1 rounded-2xl mb-5 bg-white/20 ">
              <span className="flex items-center">
                ⭐⭐⭐⭐ <FaRegStar className="text-white" />
              </span>
              <span className="text-white font-bold">4.5</span>
            </div>
            <div className="-ml-10">
              <span>(234<span className="block">reviews)</span></span>
            </div>
            <div className="flex ">
              <span className="font-bold text-2xl"><CiLocationOn /></span>
              <span className="">1.2 Km <span className="block">away</span></span>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl font-bold">$</span>
              <span>$$$ <span className="block">Restaurants</span></span>
            </div>
          </div>

          <div className="absolute lg:left-13 md:left-10 top-67 text-white flex items-center gap-5 ">


            <div className=" flex items-center gap-2 mb-5 lg:w-[90%] text-center  xl:w-full md:w-[98%]  lg:text-sm md:text-xs"
            >
              {categories.map((items) => {
                return (
                  <ul key={items.id}>

                    <button
                      className={`flex items-center w-[%]  hover:scale-105 hover:transition-all cursor-pointer gap-2 mb-5 ${category === items.title ? "bg-white text-black rounded p-1" :
                        "bg-white/10 rounded-2xl p-1  text-white "}`}
                      onClick={() => handleClick(items.title)}
                    >

                      <span className="text-2xl p-1">{items.icon}</span>
                      <p className=""
                      >{items.title} {items.number}</p>
                    </button>

                  </ul>
                )
              })}


            </div>





          </div>

        </div>

      </div>
      <div className={`relative `}>


        <div className="absolute left-30 bottom-0 w-[70%]  grid grid-cols-3 gap-2">
          {
            viewPhotos && (

              viewPhoto.map((Photos, index) => (
                <img
                  key={index}
                  src={Photos}
                  className=" w-full rounded-2xl h-44 object-cover"
                />
              )

              )
            )
          }
        </div>
      </div>

    </div>
  );
}

export default HeroBannerSection;