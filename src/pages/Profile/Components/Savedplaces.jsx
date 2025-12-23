import { BiSolidMedal } from "react-icons/bi";
import { CiLogin } from "react-icons/ci";
import { FaStar, FaRegStar , FaHeart } from "react-icons/fa";
import { GiMedalSkull } from "react-icons/gi";
import { LuBuilding2 } from "react-icons/lu";
import { MdLocationOn } from "react-icons/md";
import { VscBellDot } from "react-icons/vsc";
import { useNavigate } from "react-router-dom";

const SavedPageCard=({ value })=> {
  const navigate = useNavigate()
 
  return (
    <>
    <div className="">

    <div className="bg-white w-full rounded-xl shadow-lg overflow-hidden hover:shadow-sm mt-5 p-2">
       <div className=" h-50 w-full bg-no-repeat bg-cover bg-center relative overflow-hidden" style={{backgroundImage:`url(${value.img})`}} >
            <button className="absolute top-6 right-6 w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center cursor-pointer z-10">
                <FaHeart className="text-red-500 w-5 h-5" />  
            </button>
        </div>

      <div className="p-4 space-y-2">
        

        <div className="flex flex-col  gap-3 ">
          <h2 className="font-bold text-2xl">{value.name}</h2>
          <div className="flex items-center gap-1 text-sm ">
            <FaStar className="text-yellow-400" />
            <FaStar className="text-yellow-400" />
            <FaStar className="text-yellow-400" />
            <FaStar className="text-yellow-400" />
            <FaRegStar />
            <span>({value.star})</span>
          </div>
        </div>


        <div className="flex items-center gap-1 mt-4">
          <MdLocationOn />
          <span>{value.location}</span>
          <span className=" text-gray-500">{value.km}</span>
        </div>
        <button className=" mt-3 p-1 w-full text-center text-white rounded-3xl cursor-pointer bg-black" onClick={()=>navigate('/ViewDetailsPage')}>View Details</button>
      </div>
    </div>
    </div>
    </>
  )
}

export default SavedPageCard;
