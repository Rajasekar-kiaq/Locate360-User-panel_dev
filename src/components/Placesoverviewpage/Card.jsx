import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { GoClock } from "react-icons/go";
import { IoNavigateOutline } from "react-icons/io5";
import { useState } from "react";

const Card = ({ data }) => {
  const [liked, setLiked] = useState(false)
  

  return (
    <div className="m-2 shadow-2xl rounded-2xl">
      <div
        className="bg-cover h-50 w-full rounded-t-xl cursor-pointer"
        style={{ backgroundImage: `url(${data.image})` }}
        
      >
        <div className="w-[95%] mx-auto flex justify-between items-center text-xs">
          <div className="m-3">
            <p className="mb-2 bg-white opacity-90 rounded-lg px-2 py-0.5">
              {data.category}
            </p>
          </div>

          <div className="bg-white opacity-70 p-2 rounded-lg cursor-pointer"
          onClick={() => setLiked(!liked)} >
            {liked ? (
              <FaHeart className="w-5 h-5 text-red-500 " />
            ):(
              <CiHeart className="w-5 h-5 transition-transform duration-200 scale-110"/>
            )}
            
          </div>
        </div>

        <div className="mt-20 ml-5">
          <p className="font-bold">{data.name}</p>
          <p>{data.location}</p>
        </div>
      </div>

      <div className="flex justify-between mt-5 mb-2 px-3">
        <div>
          <FaStar className="inline text-amber-300 mr-1 " />
          <span className="font-bold lg:text-md md:text-sm ">{data.rating}</span>
          <span className="md:text-sm lg:text-md"> ({data.reviews})</span>
          <p className="ml-1 font-bold lg:text-md md:text-sm">₹{data.price}</p>
        </div>

        <div>
          <p className="flex justify-end lg:text-md md:text-sm">
            <IoNavigateOutline className="mr-1 mt-1.5 " />
            {data.distance}
          </p>
          <p>
            <GoClock className="inline mr-1" />
            {data.time}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;
