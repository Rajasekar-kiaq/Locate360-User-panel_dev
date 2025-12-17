import React from "react";
import { useNavigate } from "react-router-dom";
import { PiTelevisionSimpleBold } from "react-icons/pi";
import { FaArrowRight } from "react-icons/fa6";

const DthCard = () => {

  const navigate = useNavigate();
  
  return (
    <>
      <div className="flex justify-center items-center">
        <div className="w-full max-w-6xl mx-auto my-8 rounded-xl shadow-xl ">
          <div className="bg-violet-600 rounded-t-xl bg-linear-to-r from-purple-400 to-violet-600">
            <div className="flex justify-start gap-2 p-4">
              <div className="bg-purple-300 rounded-3xl my-auto p-3">
                <PiTelevisionSimpleBold className="my-auto text-white" />
              </div>
              <div className="flex flex-col">
                <h2 className="font-bold text-lg text-white">DTH</h2>
                <h3 className="font-normal text-sm text-white">
                  Enter your details below
                </h3>
              </div>
            </div>
          </div>
          <div className="mx-6 mt-8">
            <label className="block">
              <h3 className="text-sm font-semibold">Customer Id / RMN</h3>
            </label>
            <input
              type="text"
              className="border border-gray-300 w-full text-sm rounded p-1 my-1"
              placeholder="123456789"
            />
          </div>
          <div className="mx-6 my-4">
            <label className="block">
              <h3 className="text-sm font-semibold">Service Provider</h3>
            </label>
            <input
              type="text"
              className="border border-gray-300 w-full text-sm rounded p-1 my-1"
            />
          </div>
          <div className="mx-6">
            <button
              onClick={() => navigate("/billDetails")}
              className="my-4 bg-gray-800 rounded-xl w-full flex justify-center gap-3 p-1"
            >
              <h2 className="font-semibold text-white text-xs md:text-sm">
                Fetch Bill
              </h2>
              <FaArrowRight className="my-auto text-xs md:text-sm text-white" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DthCard;
