import { LuBuilding2 } from "react-icons/lu";
import { VscBellDot } from "react-icons/vsc";
import { CiLogin } from "react-icons/ci";
import { FaHeart, FaRegStar, FaRegHeart, FaRegEdit } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineCalendarToday, MdOutlineLoyalty } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import { BiSolidMedal } from "react-icons/bi";
import { GiMedalSkull } from "react-icons/gi";
import { GoVerified } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import SavedProfile from "./Savedpage";
import { useState } from "react";
import GeneralDetails from "../../../components/B-Common/detailsCard";

const ReviewsProfile = () => {
  const navigate = useNavigate();

  const [Name, setName] = useState("John Doe");
  const [Email, setEmail] = useState("johndoe@gmail.com");
  const [isGoldmember, setGoldmember] = useState(true);
  const [isVerified, setVerified] = useState(true);

  const initials = Name.split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const Details = [
    {
      id: 1,
      navi: "/TotalBookings",
      no: 5,
      name: "Total Bookings",
      icon: MdOutlineCalendarToday,
      iconBg: "bg-blue-200",
      iconColor: "text-blue-600",
    },
    {
      id: 2,
      navi: "/Saved",
      no: 6,
      name: "Saved Places",
      icon: FaHeart,
      iconBg: "bg-red-200",
      iconColor: "text-red-500",
    },
    {
      id: 3,
      navi: "/PreviousVisits",
      no: 0,
      name: "Previous Visits",
      icon: FaRegStar,
      iconBg: "bg-yellow-200",
      iconColor: "text-yellow-500",
    },
    {
      id: 4,
      navi: "/LoyaltyPolicies",
      no: "1,250",
      name: "Loyalty Policies",
      icon: MdOutlineLoyalty,
      iconBg: "bg-purple-200",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <>
      <div className="p-2 mt-5 flex gap-3">
        <div className="rounded-full w-10 h-10  bg-linear-to-r from-gray-900 to-gray-800 flex justify-center ">
          <LuBuilding2 className="mt-2 w-5 h-5 text-white" />
        </div>
        <div className="font-bold text-2xl mt-1 text-gray-600">Locate360</div>

        <div className="absolute right-10 flex gap-4">
          <div className=" mt-3">
            <VscBellDot className="w-5 h-5 text-red-500" />
          </div>
          <button
            className="p-2 rounded-2xl shadow-md flex gap-2 cursor-pointer "
            onClick={() => navigate("/Logout")}
          >
            <CiLogin className="mt-1" />
            Logout
          </button>
        </div>
      </div>
      <div className="w-full bg-white p-3 rounded">
        <div
          className="w-full bg-linear-to-r from-black to-gray-800
      text-white rounded py-16 px-6  flex "
        >
          <div
            className="w-20 h-20 border-4 border-white rounded-full
      flex items-center justify-center text-2xl font-bold mr-4"
          >
            {initials}
          </div>

          <div className="flex flex-col relative">
            <h1 className="text-3xl font-semibold">
              Welcome back, {Name.toUpperCase()}
            </h1>

            <div className="text-sm text-gray-200  absolute mt-20 lg:mt-11">
              {Email}
            </div>

            {isGoldmember && (
              <div className="flex items-center gap-3 absolute mt-25">
                <div
                  className="bg-white/20 border border-white px-2 py-1 
          rounded flex items-center"
                >
                  <BiSolidMedal size={18} />
                </div>

                <div
                  className="bg-white/20 border border-white px-3 py-1 
          rounded flex items-center gap-2 text-xs"
                >
                  <GiMedalSkull size={16} />
                  Gold Member{" "}
                </div>
              </div>
            )}
          </div>

          {isVerified && (
            <div
              className="flex items-center gap-2 rounded bg-white/20 border border-white w-fit
              px-2  mb-12 relative top-24 lg:top-1 left-0 lg:left-5 "
            >
              <span className="flex">
                <GoVerified />
              </span>
              <span className="text-xs">Verified</span>
            </div>
          )}

          <div className="flex items-center gap-4">
            <button
              className="flex items-center absolute right-10 rounded-full border border-black
     bg-gray-100 p-3 text-black gap-2 m-2 cursor:pointer"
              onClick={() => navigate("/EditProfilePage")}
            >
              <span>
                <FaRegEdit />
              </span>
              <span className="font-medium"> Edit Profile</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-2 mt-8">
        {Details.map((item) => (
          <GeneralDetails key={item.id} value={item} />
        ))}
      </div>

      <div className=" flex flex-col lg:flex-row rounded-2xl mt-10  ml-4 bg-white shadow-sm gap-0 lg:gap-30 p-1">
        <button
          className="rounded-2xl p-3 ml-0 lg:ml-12 flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"
          onClick={() => navigate("/Overview")}
        >
          <FaArrowTrendUp className="mt-1" /> Overview
        </button>
        <button
          className="rounded-2xl p-3 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer "
          onClick={() => navigate("/Bookings")}
        >
          <MdOutlineCalendarToday className="mt-1" />
          Bookings
        </button>
        <button
          className="rounded-2xl p-3 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer "
          onClick={() => navigate("/saved")}
        >
          <FaRegHeart className="mt-1" />
          Saved
        </button>
        <button
          className="rounded-2xl p-3 bg-white flex gap-3  justify-center hover:bg-gray-100 cursor-pointer bg-linear-to-r from-gray-900 to-gray-800 text-white"
          onClick={() => navigate("/Reviews")}
        >
          <FaRegStar className="mt-1" />
          Reviews
        </button>
        <button
          className="rounded-2xl p-3 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"
          onClick={() => navigate("/Settings")}
        >
          <IoSettingsOutline className="mt-1" />
          Settings
        </button>
      </div>

      <div className="mt-4 flex p-3">
        <div className="font-bold text-3xl ml-6">My Reviews</div>

        <button
          className="p-2 max-w-max rounded-2xl shadow-md bg-linear-to-r from-gray-800 to-gray-700 absolute right-5 flex text-white gap-2"
          onClick={() => navigate("/MyReviewsPage")}
        >
          <FaPlus className="text-white mt-1" />
          Write Review
        </button>
      </div>
      <div className="text-gray-500 px-10">0 Reviews Written</div>
    </>
  );
};

export default ReviewsProfile;
