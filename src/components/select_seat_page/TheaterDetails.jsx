import { FaRegStar } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { CiCalendar } from "react-icons/ci";
import { GoClock } from "react-icons/go";

const TheaterDetailsComp=({value})=>{
    return(
        <>
         <div className=" ml-6 mb-2 ">
                         <div className=" font-bold text-xl " >{value.moviename}</div>
                         <div className="mt-1"> {value.Genre}</div>
                         <div className=" text-orange-900 bg-yellow-300 px-1 mt-2 display : inline-block "> <FaRegStar className=" display : inline-block " />
                              <p className=" display : inline-block ml-1 "> 4.5 </p>
                          </div>
                    </div>
              
                    <hr className=" text-gray-400" />
                    
                    <div className="mt-2 flex gap-2">
                        <CiLocationOn  className="w-5 h-5 mt-1"  /> 
                        <div>{value.Theatername}</div>
                    </div>
                    <div className="flex gap-2">
                        <CiCalendar className="w-5 h-5 mt-1"  /> 
                        <div>{value.Date}</div>

                    </div>
                    <div className="flex gap-2">
                        <GoClock className="w-5 h-5 mt-1 " /> 
                        <div>{value.Timing}</div>
                    </div>

                     <hr className=" text-gray-400" />
        </>
    )
}

export default TheaterDetailsComp