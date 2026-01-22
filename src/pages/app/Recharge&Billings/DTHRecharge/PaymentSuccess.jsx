import React from "react";
import { PiTelevisionSimpleBold } from "react-icons/pi";
import { FaCheck } from "react-icons/fa6";
import { FiDownload } from "react-icons/fi";
import { IoShareSocialOutline } from "react-icons/io5";
import { BsArrowRepeat } from "react-icons/bs";

const PaymentSuccess = () => {
  return (
    <>
      <div className="flex justify-center items-center">
        <div className="w-full max-w-6xl mx-auto my-6 rounded-xl shadow-xl">
          <div className="bg-green-500 rounded-t-xl">
            <div className="flex justify-center items-center">
              <div className="bg-white rounded-4xl inline-block mt-4">
                  <FaCheck className="text-3xl text-green-600 m-4" />
              </div>
            </div>
            <div className="flex flex-col text-center py-3">
              <h3 className="text-2xl font-bold text-white">Payment Successfull!</h3>
              <h3 className="text-sm font-normal text-white">Your transaction has been completed successfully</h3>
            </div>
          </div>
          <div className="bg-white">
            <div className="bg-gray-200 rounded-xl mx-4 my-4">
              <div className="flex justify-start gap-2 pt-4 px-4">
                <div className="bg-purple-300 rounded-3xl my-auto p-3">
                  <PiTelevisionSimpleBold className="my-auto text-purple-700" />
                </div>
                <h2 className="font-bold text-lg my-auto">
                  Transaction Summary
                </h2>
              </div>
              <div className="flex flex-col gap-3 py-4 px-4">
                <div className="flex justify-between">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Transaction ID
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm ">
                    TXN12683983992921
                  </h3>
                </div>
                <div className="flex justify-between">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Service
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm ">DTH</h3>
                </div>
                <div className="flex justify-between">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Amount Paid
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm ">$146</h3>
                </div>
                <div className="flex justify-between">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Payment Method
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm ">
                    Net banking
                  </h3>
                </div>
                <div className="flex justify-between">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Date & Time
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm ">
                    25/11/2025, 18:34:07
                  </h3>
                </div>
              </div>
            </div>
            <div className="mx-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="border border-gray-400 rounded-xl flex flex-col text-center gap-1 p-3">
                  <FiDownload className="mx-auto text-blue-500"/>
                  <h2 className="font-medium text-sm">Download</h2>
                </div>
                <div className="border border-gray-400 rounded-xl flex flex-col text-center gap-1 p-3">
                  <IoShareSocialOutline className="mx-auto text-green-500"/>
                  <h2 className="font-medium text-sm">Share</h2>
                </div>
                <div className="border border-gray-400 rounded-xl flex flex-col text-center gap-1 p-3">
                  <BsArrowRepeat className="mx-auto text-purple-500"/>
                  <h2 className="font-medium text-sm">Repeat</h2>
                </div>
              </div>
            </div>
            <div className="mx-4 my-4">
              <button className="bg-gray-800 hover:bg-black w-full rounded-xl text-white text-sm p-2 font-medium">Done</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentSuccess;
