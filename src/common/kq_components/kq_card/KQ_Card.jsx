import React from "react";
import { IoTimeOutline } from "react-icons/io5";
import { FaRegStar } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { LuPhone } from "react-icons/lu";
import { TfiMedallAlt } from "react-icons/tfi";
import { MdOutlineVerified } from "react-icons/md";
import { GrLocationPin } from "react-icons/gr";
import { BsStars } from "react-icons/bs";
import { GoClock } from "react-icons/go";
import { PiDotOutlineFill } from "react-icons/pi";
import { GrLocation } from "react-icons/gr";
import { FaStar } from "react-icons/fa";
import KQ_Button from "../kq_button/KQ_Button";


const KQ_Card = ({
  title,
  description,
  varient = "",
  icon,
  className = "",
  offer,
  date,
  onClick,
  image,
  bgcolor,
  bg1,
  txtcolor,
  text,
  star,
  author,
  views,
  featured,
  discount,
  percentage,
  rating,
  content,
  location,
  km,
  price,
  Oprice,
  availabilityClick,
  callClick,
}) => {
  const renderVarient = () => {
    switch (varient) {
      case "InstantServices":
        return (
          <>
            <div
              className=" lg:w-80 cursor-pointer transition-transform duration-500 ease-out hover:scale-105 xl:w-full h-86 cursor-pointer rounded-2xl shadow-lg bg-white overflow-hidden hover:shadow-sm"
              onClick={onClick}
            >
              <div className="relative h-46 w-full">
                <img
                  src={image}
                  alt="Windmills"
                  className="h-full w-full  object-cover"
                />

                <div
                  className={`absolute inset-0 bg-linear-to-t ${bgcolor} to-transparent`}
                />

                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-white rounded-xl p-4 shadow-md">
                    {/* <LuZap className="text-orange-500" size={32} /> */}
                    {icon}
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h2 className="text-xl font-bold text-gray-800">{title}</h2>

                <p className="text-gray-600 mt-1 text-sm">
                  {description}
                  {/* Pay mobile, electricity, DTH, water, gas bills & insurance instantly */}
                </p>

                <div
                  className={`text-xs w-fit mt-4 font-medium ${bg1} ${txtcolor} px-3 py-1 rounded-full`}
                >
                  {text}
                </div>
              </div>
            </div>
          </>
        );

      case "Card":
        return (
          <>
            <div className="flex flex-col text-center md:px-0 lg:px-5 xl:px-13 py-10 border-1 border-gray-100 rounded-lg bg-white hover:shadow-lg">
              <div>{icon}</div>
              <div className="font-bold text-lg lg:text-xl pt-3"> {title}</div>
              <div className="text-gray-500 text-xs lg:text-sm px-3">
                {description}
              </div>
            </div>
          </>
        );

      case "Curated":
        return (
          <>
            <div
              className="bg-cover h-50 w-full rounded-xl cursor-pointer px-3 mt-6 relative transition-all text-black duration-300 filter grayscale hover:grayscale-0 "
              style={{ backgroundImage: `url(${image})` }}
            >
              <div className=" flex flex-col justify-end absolute bottom-4 text-white ">
                <div>
                  <p className="font-bold text-2xl"> {title}</p>
                  <p> {description} </p>
                  <p> {text} </p>
                </div>
              </div>
            </div>
          </>
        );
      case "DDCardPage":
        return (
          <>
            <div
              onClick={onClick}
              className="w-full border-1 cursor-pointer border-gray-300 rounded-xl min-h-90 hover:scale-101 transition transform duration-300 ease-in-out"
            >
              <div
                className="w-full h-40 bg-cover bg-center flex flex-col rounded-t-xl justify-center px-6 text-white"
                style={{ backgroundImage: `url(${image})` }}
              >
                <div className=" flex flex-col items-end pb-26">
                  <div className="bg-red-500 px-3 py-1 rounded-md text-white font-bold text-lg ">
                    {offer}
                  </div>
                </div>
              </div>

              <div className=" mt-4 px-4 ">
                <div className=" font-bold text-xl mb-3 "> {title}</div>
                <div>
                  <div className=" flex flex-row justify-between">
                    <div className=" text-gray-700 pb-6">
                      <div> {description}</div>
                      <div className="pr-18">
                        {" "}
                        <IoTimeOutline className=" display : inline-block " />{" "}
                        {date}
                      </div>
                    </div>

                    <div className=" mt-2 pb-10 text-gray-800 font-semibold">
                      {" "}
                      {text}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        );

      case "RestaurantBusinessCard":
        return (
          <div className="rounded-xl shadow-md bg-white overflow-hidden flex-1 w-full  ">
            <div
              className='bg-cover  h-55  hover:shadow-2xl "
 '
              style={{ backgroundImage: `url(${image})` }}
              onClick={onClick}
            >
              <div className="w-[95%] mx-auto flex justify-between items-center text-xs">
                <div className="m-3">
                  <p
                    className={`${featured ? "visible" : "hidden"} mb-2  bg-linear-to-r from-amber-300  to-amber-500/50 rounded-lg  text-center px-2 py-0.5 flex items-center`}
                  >
                    <span>
                      <BsStars />
                    </span>
                    <span>Featured</span>
                  </p>
                  <p className="flex items-center space-x-1 text-center px-2 py-0.5  bg-blue-500 text-white text-xs  rounded-lg">
                    <MdOutlineVerified className="text-xs" />
                    <span>verified</span>
                  </p>
                </div>
                <div>
                  <p className="bg-green-500 flex items-center gap-2 text-white text-center px-2 py-0.5 rounded-lg">
                    <span>
                      <GoClock />
                    </span>
                    <span>Open Now</span>
                  </p>
                </div>
              </div>
              <div
                className={`${discount ? "visible" : "hidden"} flex justify-end mr-5  top-0`}
              >
                <p className="bg-red-600 h-10 w-10 text-center  rounded-lg text-white  text-sm font-bold ">
                  <span className="block opacity-70 ">Save</span>
                  <span className="block  ">{percentage}</span>
                </p>
              </div>
            </div>
            <div className="w-[90%] mx-auto">
              <div className="flex justify-between items-center mt-6 ">
                <h2 className="font-bold text-xl">{title}</h2>
                <p className="bg-gray-200  text-center px-2 py-0.5 rounded-2xl text-xs">
                  Restaurants
                </p>
              </div>
              <div className="flex justify-between bg-gray-300/50 py-1 px-2 rounded-lg items-center">
                <div className="flex justify-between items-center gap-1.5">
                  <p className="bg-blue-950/90  px-3 py-1 text-white  rounded-lg text-sm">
                    {rating}
                  </p>

                  <p className="text-xs">
                    <span className="flex items-center gap-0.5 lg:text-lg pt-2">
                      <span className="flex items-center gap-0.5 text-yellow-300">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </span>
                      <FaStar className="text-gray-100" />
                    </span>

                    <span className="block">{views}</span>
                    <span className="block">reviews</span>
                  </p>
                </div>
                <p className="text-xs p-1 bg-green-300/60 gap-1 px-2 py-0.5 flex justify-center items-center  text-green-700 rounded-xl">
                  <span>
                    <TfiMedallAlt />
                  </span>
                  <span>Excellent</span>
                </p>
              </div>
              <div>
                <div>
                  <p
                    className={`${txtcolor} my-3 flex items-center gap-1.5 text-sm`}
                  >
                    <span>{icon}</span>
                    <span> {content}</span>
                  </p>
                </div>

                <div className="text-gray-400 text-sm  ">
                  <p className="mb-4 h-10">{description}</p>
                  <div>
                    <div className="flex  items-center gap-1">
                      <span className="text-orange-600">
                        <GrLocation />
                      </span>
                      <span>{location}</span>
                    </div>
                    <div className="flex justify-between  items-center">
                      <div className="flex  items-center gap-1">
                        <GrLocationPin />
                        <span>{km} away</span>
                      </div>
                      <span className="text-orange-500  font-bold ">
                        <span className="mr-2 text-gray-400">{price}</span>
                        <span className="text-lg">{Oprice}</span>
                      </span>{" "}
                    </div>
                    <p className="border-b shadow-2xl border-gray-300 m-4"></p>
                  </div>
                </div>
              </div>

              <div className="flex mb-4 gap-x-3 w-full">
                <KQ_Button
                  Icon={LuPhone}
                  text="Call"
                  type="next"
                  className="flex items-center cursor-pointer justify-center gap-x-1.5 flex-1 bg-white text-sm font-semibold px-5 md:py-1.5 lg:py-2 border-2 border-gray-200 rounded-xl"
                  onClick={callClick}
                />
                <KQ_Button
                  type="next"
                  text="See Availability"
                  className="flex-1 flex  items-center justify-center cursor-pointer  text-white bg-orange-500 px-5 md:py-1.5 lg:py-2 border-2 border-gray-200 rounded-xl"
                  onClick={availabilityClick}
                />
              </div>

              <div className="text-green-500  bg-green-300/40 p-1.5 mb-2 rounded-lg text-sm  text-center">
                <p className="flex items-center justify-center ">
                  <span>
                    <MdOutlineVerified className="text-xs mr-2" />
                  </span>
                  <span>Verified Business</span>
                  <span className=" text-lg  text-green-500 ">
                    <PiDotOutlineFill />
                  </span>
                  <span>Secure Booking</span>
                </p>
              </div>
            </div>
          </div>
        );

      case "MoveListsComp":
        return (
          <div onClick={onClick}>
            <div className="rounded-2xl shadow-sm w-full min-h-30 lg:min-h-85 cursor-pointer hover:scale-105 hover ">
              <div
                className="h-56 w-full bg-no-repeat bg-cover bg-center rounded-t-2xl"
                style={{ backgroundImage: `url(${image})` }}
              >
                <div className="w-fit flex gap-1 bg-yellow-400 rounded-xl p-1 relative top-2 left-3 ">
                  <FaRegStar className="mt-1 w-4 h-3" />
                  <div className="text-sm">{star}</div>
                </div>
              </div>
              <div className="mt-6 px-3 font-bold text-md">{title}</div>
              <div className="text-sm px-3 text-gray-500 pb-6">
                {description}
              </div>
            </div>
          </div>
        );

      case "FromOurBlog":
        return (
          <div className="rounded-xl shadow-xl cursor-pointer">
            <img
              src={image}
              className="rounded-t-xl w-full"
              onClick={onClick}
            />

            <p className="text-2xl font-bold p-2">{title}</p>

            <p className="text-gray-500 px-2 py-1 text-sm">{description}</p>

            <div className="flex justify-between text-gray-500 p-2">
              <p className="text-sm">
                {author} · {date}
              </p>

              <p className="text-sm flex items-center">
                <IoEyeOutline className="mx-1" />
                {views}
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return <>{renderVarient()}</>;
};

export default KQ_Card;
