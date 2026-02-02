import { TbMovie } from "react-icons/tb";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaRegStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { movielistdata } from "@/components/MovieListPage/MovieListData";


const MoveListsComp = () => {
  const [data] = useState(movielistdata);
  const navigate = useNavigate();

  return (
    <>
      <div className="px-7">
        <div className="p-1 rounded-xl shadow-sm flex gap-2 bg-violet-200 w-fit">
          <TbMovie className="text-violet-600 mt-1 w-4 h-3.5" />
          <div className="text-violet-600 text-sm">Now Showing</div>
        </div>
        <div className="relative flex mt-2">
          <div className="text-3xl font-bold">Latest Movies </div>
          <div
            className="p-0.5 rounded-xl shadow-sm bg-white flex absolute right-2 mt-3 cursor-pointer"
            onClick={() => navigate("/ViewAllMovies")}
          >
            <div className="text-sm px-5 font-bold">View All Movies</div>
            <IoIosArrowRoundForward className="mt-0.5 w-6 h-5" />
          </div>
        </div>
        <div className="text-sm text-gray-500 mt-1">
          Book tickets for the latest blockbusters
        </div>

      <div className="mt-5 grid lg:grid-cols-6 md:grid-cols-3 grid-cols-1 gap-6">
        {data.map((value) => (
          <div onClick={() => navigate(`/movie/${value.id}`,{state:{value : value}})}>
                      <div className="rounded-2xl cursor-pointer shadow-sm w-full min-h-30 lg:min-h-85 ">
                          <div className="h-56 w-full bg-no-repeat bg-cover bg-center rounded-t-2xl" style={{backgroundImage:`url(${value.image})`}}>
                              <div className="w-fit flex gap-1 bg-yellow-400 rounded-xl p-1 relative top-2 left-3 "><FaRegStar className="mt-1 w-4 h-3"/><div className="text-sm">{value.star}</div></div>
                          </div>
                          <div className="mt-6 px-3 font-bold text-md">{value.name}</div>
                          <div className="text-sm px-3 text-gray-500 pb-6">{value.genre}</div>
                      </div>
                  </div>
        ))}
      </div>

      </div>
    </>
  );
};
export default MoveListsComp;
