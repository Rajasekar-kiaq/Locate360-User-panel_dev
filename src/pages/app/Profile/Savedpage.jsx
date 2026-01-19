import { GiMedalSkull } from "react-icons/gi";
import { BiSolidMedal } from "react-icons/bi";
import { GoVerified } from "react-icons/go";
import { FaRegEdit } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { MdOutlineCalendarToday } from "react-icons/md";
import { FaRegStar } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { MdOutlineLoyalty } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { FiFilter } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import Imgh from "@assets/Images/hotel_interior.jpg";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { CiLogin } from "react-icons/ci";
import { LuBuilding2 } from "react-icons/lu";
import { VscBellDot } from "react-icons/vsc";
import SavedPageCard from "../../../components/SavedPage/Savedplaces";
import GeneralDetails from "../../../components/B-Common/detailsCard";

const SavedProfile = () => {
  const navigate = useNavigate();

  const [Name, setName] = useState("John Doe");
  const [Email, setEmail] = useState("johndoe@gmail.com");
  const [isGoldmember, setGoldmember] = useState(true);
  const [isVerified, setVerified] = useState(true);

  const initials = Name.split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const [Carddata, setCarddata] = useState([
    {
      id: 1,
      img: Imgh,
      name: "The Grand Palace Restraurant",
      category: "Restaurant",
      star: "4.5",
      location: "Ahmedabad",
      km: " (3.2 kms)  ",
    },
    {
      id: 2,
      img: Imgh,
      name: "Pizza Paradise",
      category: "Cafe",
      star: "4.5",
      location: "Ahmedabad ",
      km: " (3.2 kms)",
    },
    {
      id: 3,
      img: Imgh,
      name: "Sushi Masters",
      category: "Restaurant",
      star: "4.5",
      location: "Ahmedabad",
      km: "(3.2 kms) ",
    },
    {
      id: 4,
      img: Imgh,
      name: "The Holiday Inn",
      category: "Hotel",
      star: "4.5",
      location: "Ahmedabad",
      km: "(3.2 kms)",
    },
    {
      id: 5,
      img: Imgh,
      name: "The Budget Stay",
      category: "Hotel",
      star: "4.5",
      location: "Ahmedabad",
      km: "(3.2 kms)",
    },
    {
      id: 6,
      img: Imgh,
      name: "Rest in Motel",
      category: "Hotel",
      star: "4.5",
      location: "Ahmedabad",
      km: "(3.2 kms)",
    },
  ]);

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
  const [OpenFilter, setOpenFilter] = useState(false);

  const [SelectedFilter, setSelectedFilter] = useState("All");

  const fliterCards =
    SelectedFilter === "All"
      ? Carddata
      : Carddata.filter((card) => card.category === SelectedFilter);

  return (
    <>
      <div className="p-2 mt-10 flex gap-3 px-8 ">
        <div className="rounded-full w-10 h-10  bg-linear-to-r from-gray-900 to-gray-800 flex justify-center ">
          <LuBuilding2 className="mt-2 w-5 h-5 text-white" />
        </div>
        <div className="font-bold text-2xl mt-1 text-gray-600 ">Locate360</div>

        <div className="absolute right-10 flex gap-6">
          <div className=" mt-3">
            <VscBellDot className="w-5 h-5 text-red-500" />
          </div>
          <button
            className="p-2 rounded-2xl shadow-md flex gap-2"
            onClick={() => navigate("/LogoutPage")}
          >
            <CiLogin className="mt-1" />
            Logout
          </button>
        </div>
      </div>
      <div className="w-full bg-white p-3 rounded">
        <div
          className="w-full bg-linear-to-r from-black  to-gray-900
      text-white rounded py-16 px-3  flex "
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
                px-2  mb-12 relative top-24 lg:top-1 right-7 lg:left-5 "
            >
              <span className="flex">
                <GoVerified />
              </span>
              <span className="text-xs">Verified</span>
            </div>
          )}

          <div className="flex items-center gap-4">
            <button
              className="flex items-center absolute right-12 rounded-full border border-black
     text-black bg-gray-200
     p-3 bg-black-500  gap-2 m-2"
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

      <div className=" flex flex-col lg:flex-row rounded-2xl mt-10 ml-4 bg-white shadow-sm justify-between p-1">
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
          className="rounded-2xl p-3 bg-white flex gap-3  justify-center hover:bg-gray-100 cursor-pointer bg-linear-to-r from-gray-900 to-gray-800 text-white"
          onClick={() => navigate("/Saved")}
        >
          <FaRegStar className="mt-1" />
          Saved
        </button>
        <button
          className="rounded-2xl p-3 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer "
          onClick={() => navigate("/Reviews")}
        >
          <FaRegHeart className="mt-1" />
          Reviews
        </button>
        <button
          className="rounded-2xl p-3 mr-0 lg:mr-12 bg-white flex gap-3 justify-center hover:bg-gray-100 cursor-pointer"
          onClick={() => navigate("/Settings")}
        >
          <IoSettingsOutline className="mt-1" />
          Settings
        </button>
      </div>

      <div className="flex mt-10 px-5">
        <div className="font-bold text-4xl ">
          Saved Places
          <div className="text-gray-500 text-lg ">6 Businessess Booked</div>
        </div>

        <div className="relative w-fit ml-auto">
          <button
            className="w-max-w text-center  p-2 bg-white rounded-2xl shadow-md flex  gap-2 cursor-pointer "
            onClick={() => setOpenFilter(!OpenFilter)}
          >
            <FiFilter className="mt-1.5" />
            Filter
          </button>
          {OpenFilter && (
            <div className="bg-white absolute z-10 right-0 mt-5 w-40 shadow-lg rounded-lg">
              <button
                onClick={() => {
                  setSelectedFilter("Restaurant");
                  setOpenFilter(false);
                }}
                className=" w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Restaurants
              </button>
              <button
                onClick={() => {
                  setSelectedFilter("Hotel");
                  setOpenFilter(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Hotels
              </button>
              <button
                onClick={() => {
                  setSelectedFilter("Cafe");
                  setOpenFilter(false);
                }}
                className=" w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Cafe
              </button>
              <button
                onClick={() => {
                  setSelectedFilter("All");
                  setOpenFilter(false);
                }}
                className=" w-full text-left px-4 mb-3 hover:bg-gray-100"
              >
                Clear Filter
              </button>
            </div>
          )}
        </div>
      </div>

      <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {fliterCards.length > 0 ? (
          fliterCards.map((saved) => (
            <SavedPageCard key={saved.id} value={saved} />
          ))
        ) : (
          <p>No results Found</p>
        )}
      </div>
    </>
  );
};

export default SavedProfile;
