import { FaRegHeart, FaRegStar } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineCalendarToday } from "react-icons/md";
import { MdOutlineLoyalty } from "react-icons/md";
import { FaHeart, FaRegEdit } from "react-icons/fa";
import HeaderDetails from "@/components/Profile/headerdetails";
import { useState } from "react";
import OverviewProfile from "./OverviewPage";
import BookingProfile from "./BookingsPage";
import SavedProfile from "./SavedPage";
import ReviewsProfile from "./ReviewsPage";
import SettingsReview from "./SettingsPage";

const Profile = () => {
  const Details = [
    {
      id: 1,
      navi: "/TotalBookings",
      no: 5,
      name: "Total Bookings",
      icon: <MdOutlineCalendarToday className="w-5 h-5 text-blue-600" />,
      iconBg: "bg-blue-200",
    },
    {
      id: 2,
      navi: "/Saved",
      no: 6,
      name: "Saved Places",
      icon: <FaHeart className="w-5 h-5 text-red-600" />,
      iconBg: "bg-red-200",
    },
    {
      id: 3,
      navi: "/PreviousVisits",
      no: 0,
      name: "Previous Visits",
      icon: <FaRegStar className="w-5 h-5 text-yellow-600" />,
      iconBg: "bg-yellow-200",
    },
    {
      id: 4,
      navi: "/LoyaltyPolicies",
      no: "1,250",
      name: "Loyalty Policies",
      icon: <MdOutlineLoyalty className="w-5 h-5 text-purple-600" />,
      iconBg: "bg-purple-200",
    },
  ];

  const stepperdetails = [
    {
      id: 1,
      name: "Overview",
      navi: "/overview",
      component: <OverviewProfile />,
      icon: <FaArrowTrendUp className="mt-1" />,
    },
    {
      id: 2,
      name: "Bookings",
      navi: "/bookings",
      component: <BookingProfile />,
      icon: <MdOutlineCalendarToday className="mt-1" />,
    },
    {
      id: 3,
      name: "Saved",
      navi: "/saved",
      component: <SavedProfile />,
      icon: <FaRegHeart className="mt-1" />,
    },
    {
      id: 4,
      name: "Reviews",
      navi: "/reviews",
      component: <ReviewsProfile />,
      icon: <FaRegStar className="mt-1" />,
    },
    {
      id: 5,
      name: "Settings",
      navi: "/settings",
      component: <SettingsReview />,
      icon: <IoSettingsOutline className="mt-1" />,
    },
  ];
  const [Selected, setSelected] = useState(stepperdetails[0]);

  return (
    <>
      <HeaderDetails />

      <div className="flex gap-2 mt-8">
        {Details.map((item) => (
          <button
            key={item.id}
            className=" rounded-2xl shadow-xl p-6 w-full bg-white ml-4"
            onClick={() => navigate(item.navi)}
          >
            <div className="flex items-start justify-between">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${item.iconBg}`}
              >
                {item.icon}
              </div>
              <FaArrowTrendUp className="text-green-500 w-6 h-6" />
            </div>
            <div className="mt-4 text-2xl font-bold text-black text-left">
              {item.no}
            </div>
            <div className="mt-2  text-gray-700 text-left">{item.name}</div>
          </button>
        ))}
      </div>

      <div className="pl-4">
        <div className=" flex  rounded-2xl mt-10  bg-white shadow-sm justify-evenly p-1">
          {stepperdetails.map((items) => (
            <div key={items.id}>
              <button
                className={`rounded-2xl p-3 flex gap-3 justify-center hover:bg-gray-100 hover:text-black cursor-pointer
            ${
              Selected.id === items.id ? "bg-gray-800 text-white" : "bg-white"
            }`}
                onClick={() => setSelected(items)}
              >
                {items.icon} {items.name}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">{Selected.component}</div>
    </>
  );
};

export default Profile;
