import { TbMovie } from "react-icons/tb";
import { FaArrowRight } from "react-icons/fa";
// import { FaRegStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { movielistdata } from "@/components/MovieListPage/MovieListData";
import KQ_Button from "@/common/kq_components/kq_button/KQ_Button";
import KQ_Card from "@/common/kq_components/kq_card/KQ_Card";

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

        <div className="mt-5 grid lg:grid-cols-6 md:grid-cols-3 grid-cols-1 gap-6">
          {data.map((value) => (
            <KQ_Card
              varient="MoveListsComp"
              onClick={() =>
                navigate(`/movie/${value.id}`, { state: { value: value } })
              }
              image={value.image}
              star={value.star}
              title={value.name}
              description={value.genre}
            />
          ))}
        </div>
      </div>
    </>
  );
};
export default MoveListsComp;