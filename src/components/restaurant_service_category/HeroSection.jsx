import Restaurant from "@/assets/restaurants_service_category/restaurant_hero.jpg";
import { PiBuildingOffice } from "react-icons/pi";
import { FaGreaterThan } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { routePath } from '@/routes/routePath';
const HeroSection=()=> {
  const navigate=useNavigate()
  return (
    <div className="w-full">
      <div
        className="lg:w-[95%] md:w-[95%] md:mx-auto sm:w-[95%] sm:mx-auto  max-sm:w-[95%] max-sm:mx-auto mx-auto my-10 h-60 text-white relative bg-cover bg-center rounded-xl"
        style={{ backgroundImage: `url(${Restaurant})` }}
      >
        <div className="flex gap-3 items-center absolute top-10 left-10">
          <p className="opacity-70 hover:opacity-100 cursor-pointer" onClick={()=>navigate(`${routePath.app.dashboard}`)}>Home</p>
          <FaGreaterThan className="opacity-70" />
          <p className="font-semibold cursor-pointer">Restaurants</p>
        </div>
        <h2 className="text-4xl font-bold absolute top-20 left-10">
          Restaurants
        </h2>
        <div className="absolute top-32 left-10">
          <div className="">
           <p className='flex   items-center gap-2 '>
                 <span className='text-lg'><PiBuildingOffice/></span>
                 <span className='flex-1 flex flex-col '>4 businesses</span> 
               </p>  
            <span className='ml-7'>found</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default HeroSection;