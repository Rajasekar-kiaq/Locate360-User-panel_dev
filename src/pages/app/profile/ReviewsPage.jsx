import { FaHeart, FaRegStar, FaRegHeart, FaRegEdit } from "react-icons/fa";
import { MdOutlineCalendarToday, MdOutlineLoyalty } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";


const ReviewsProfile = () => {
  const navigate = useNavigate()

  return (
    <>
      <div className="mt-4 flex p-3">
        <div className="font-bold text-3xl pl-4">My Reviews</div>

        <button
          className="p-2 max-w-max rounded-2xl shadow-md bg-linear-to-r from-gray-800 to-gray-700 absolute right-6 flex text-white gap-2"
          onClick={() => navigate("/MyReviewsPage")}
        >
          <FaPlus className="text-white mt-1" />
          Write Review
        </button>
      </div>
      <div className="text-gray-500 pl-7 pb-8">0 Reviews Written</div>
    </>
  );
};

export default ReviewsProfile;
