import { FaArrowTrendUp } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

function GeneralDetails({ value }) {
  const navigate = useNavigate();
  const Icon = value.icon

  return (
    <button className=" rounded-2xl shadow-xl p-6 w-70 bg-white ml-4" onClick={() => navigate(value.navi)}>
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${value.iconBg}`}>
          {Icon && <Icon className={`w-5 h-5 ${value.iconColor}`} />}</div>
       <FaArrowTrendUp className="text-green-500 w-6 h-6" />
      </div>
      <div className="mt-4 text-2xl font-bold text-black">{value.no}</div>
      <div className="mt-2  text-gray-700 ">{value.name}</div>
    </button>
  );
}

export default GeneralDetails;
