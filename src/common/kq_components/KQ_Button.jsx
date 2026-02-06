import React from "react";
import { IoLocationOutline } from "react-icons/io5";

const KQ_Button = ({
  type = "",
  name,
  text = "",
  varient = "",
  key,
  icon,
  Icon,
  onClick,
  wid,
  className = "",
}) => {
  const renderVarient = () => {
    switch (varient) {
      case "Icons":
        return (
          <div
            key={key}
            onClick={onClick}
            className="flex flex-col p-6 cursor-pointer font-semibold text-center gap-2 transition transform duration-500 hover:scale-110"
          >
            <div> {icon}</div>
            <div>{name}</div>
          </div>
        );

      case "TrendingNow":
        return (
          <div
            key={key}
            className={`rounded-3xl cursor-pointer font-medium shadow-md p-2 bg-stone-200 hover:shadow-2xl text-center ${wid}`}
          >
            🔥{name}
          </div>
        );

      case "PopularCities":
        return (
          <div
            key={key}
            className="p-3 md:p-4 font-medium cursor-pointer hover:shadow-lg rounded-2xl border border-gray-200 flex flex-col justify-center items-center"
          >
            <IoLocationOutline />
            <div>{name}</div>
          </div>
        );
    }
  };

  return (
    <>
      <button type={type} className={className} onClick={onClick}>
        {renderVarient()}
        {text}
        {Icon && (
          <div className="my-auto">
            <Icon />
          </div>
        )}
      </button>
    </>
  );
};

export default KQ_Button;
