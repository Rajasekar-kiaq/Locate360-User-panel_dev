import { TbMovie } from "react-icons/tb";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import KQ_Button from "@/common/kq_components/KQ_Button";
import KQ_Card from "@/common/kq_components/KQ_Card";
import { movielistdata } from "@/components/movie_list_page/MovieListData";
import { FaRegStar } from "react-icons/fa";

const MoveListsComp = () => {
  const [data] = useState(movielistdata);
  const navigate = useNavigate();

  return (
    <>
      <div className="px-7 block ">
        <div className="p-1 rounded-xl shadow-sm flex gap-2 bg-violet-200 w-fit">
          <TbMovie className="text-violet-600 mt-1 w-4 h-3.5" />
          <div className="text-violet-600 text-sm">Now Showing</div>
        </div>
        <div className="flex justify-between mt-2">
          <div className="text-3xl font-bold">Latest Movies </div>

          <KQ_Button
            Icon={FaArrowRight}
            className="border-1 border-gray-3x00 p-1 px-2 rounded-lg my-auto cursor-pointer hover:bg-gray-200 transition transform duration-300 font-medium mr-4 flex gap-2"
            text="View All Movies"
            type="next"
            onClick={() => navigate("/ViewAllMovies")}
          />
        </div>
        <div className="text-sm text-gray-500 mt-1">
          Book tickets for the latest blockbusters
        </div>

        <div className="">


        <div className="mt-5 flex animate-scroll gap-6 ">
          {[...data,...data].map((value) => (
            
            <div onClick={() => navigate(`/movie/${value.id}`, { state:{value:value } })}>
              <div className="rounded-2xl shadow-sm w-[200px] min-h-30 lg:min-h-85 cursor-pointer hover:scale-105 hover ">
                <div className="h-56 w-full bg-no-repeat bg-cover bg-center rounded-t-2xl" style={{ backgroundImage: `url(${value.image})` }}>
                  <div className="w-fit flex gap-1 bg-yellow-400 rounded-xl p-1 relative top-2 left-3 "><FaRegStar className="mt-1 w-4 h-3" /><div className="text-sm">{value.star}</div></div>
                </div>
                <div className="mt-6 px-3 font-bold text-md">{value.name}</div>
                <div className="text-sm px-3 text-gray-500 pb-6">{value.genre}</div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </>
  );
};
export default MoveListsComp;