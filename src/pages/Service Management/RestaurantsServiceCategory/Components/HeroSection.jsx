
import Restaurant from "../../../../../public/RestaurantsServiceCategory/RestaurantHero.jpg";
import { PiBuildingOffice } from "react-icons/pi";
import { FaGreaterThan } from "react-icons/fa6";

function HeroSection() {
  return (
    <div className="w-full">
      <div
        className="w-[95%] mx-auto my-10 h-60 text-white relative bg-cover bg-center rounded-xl"
        style={{ backgroundImage: `url(${Restaurant})` }}
      >
        <div className="flex gap-3 items-center absolute top-10 left-10">
          <p className="opacity-70">Home</p>
          <FaGreaterThan className="opacity-70" />
          <p className="font-semibold">Restaurants</p>
        </div>
        <h2 className="text-4xl font-bold absolute top-20 left-10">
          Restaurants
        </h2>
        <div className="absolute top-32 left-10">
          <div className="">
           <p className='flex   items-center gap-2 '>
                 <span className='text-lg'><PiBuildingOffice/></span>
                 <span className='flex-1 flex flex-col '>4 businesses </span> 
               </p>  
            <span className='ml-7'>found</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default HeroSection;