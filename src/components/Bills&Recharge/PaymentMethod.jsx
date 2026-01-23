import React from "react";
import { HiOutlineDeviceMobile } from "react-icons/hi";
import { LuCreditCard } from "react-icons/lu";
import { AiTwotoneBank } from "react-icons/ai";
import { LuWallet } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const PaymentMethod = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex justify-center items-center">
        <div className="w-full max-w-6xl mx-auto my-6 rounded-xl shadow-xl">
          <h2 className="font-bold text-lg md:text-xl p-5">
            Choose Payment Method
          </h2>
          <div className="flex flex-col mx-6">
            <div className="border border-gray-400 rounded-xl hover:bg-blue-100 hover:outline-2 outline-black">
              <div className="flex justify-start p-3 gap-3">
                <input type="radio" className="my-auto" />
                <div className="my-auto bg-purple-200 rounded-xl">
                  <HiOutlineDeviceMobile className="h-5 w-5 m-2 text-purple-800" />
                </div>
                <div className="flex flex-col my-auto">
                  <h2 className="font-semibold text-sm">UPI</h2>
                  <h3 className="font-medium text-xs text-gray-700">
                    Pay using any UPI app
                  </h3>
                </div>
              </div>
            </div>
            <div className="border border-gray-400 rounded-xl mt-4 hover:bg-blue-100 hover:outline-2 outline-black">
              <div className="flex justify-start p-3 gap-3">
                <input type="radio" className="my-auto" />
                <div className="my-auto bg-blue-200 rounded-xl">
                  <LuCreditCard className="h-5 w-5 m-2 text-blue-800" />
                </div>
                <div className="flex flex-col my-auto">
                  <h2 className="font-semibold text-sm">Credit / Debit Card</h2>
                  <h3 className="font-medium text-xs text-gray-700">
                    Visa, Mastercard, Amex
                  </h3>
                </div>
              </div>
            </div>
            <div className="border border-gray-400 rounded-xl mt-4 hover:bg-blue-100 hover:outline-2 outline-black">
              <div className="flex justify-start p-3 gap-3">
                <input type="radio" className="my-auto" />
                <div className="my-auto bg-green-200 rounded-xl">
                  <AiTwotoneBank className="h-5 w-5 m-2 text-green-800" />
                </div>
                <div className="flex flex-col my-auto">
                  <h2 className="font-semibold text-sm">Net Banking</h2>
                  <h3 className="font-medium text-xs text-gray-700">
                    All major banks supported
                  </h3>
                </div>
              </div>
            </div>
            <div className="border border-gray-400 rounded-xl mt-4 hover:bg-blue-100 hover:outline-2 outline-black">
              <div className="flex justify-start p-3 gap-3">
                <input type="radio" className="my-auto" />
                <div className="my-auto bg-orange-200 rounded-xl">
                  <LuWallet className="h-5 w-5 m-2 text-orange-800" />
                </div>
                <div className="flex flex-col my-auto">
                  <h2 className="font-semibold text-sm">Wallet</h2>
                  <h3 className="font-medium text-xs text-gray-700">
                    Paytm, Phonepe, Google Pay
                  </h3>
                </div>
              </div>
            </div>
            <div className="border border-gray-400 rounded-xl mt-4 bg-gray-100 ">
              <div className="flex flex-col my-4">
                <div className="flex justify-between">
                  <h3 className="text-sm text-gray-700 font-semibold pl-4 ">
                    Amount
                  </h3>
                  <h3 className="text-sm text-gray-900 font-semibold pr-4">
                    $19
                  </h3>
                </div>
                <div className="flex justify-between">
                  <h3 className="text-sm text-gray-700 font-semibold pl-4 pt-2">
                    Convenience Fee
                  </h3>
                  <h3 className="text-sm text-gray-900 font-semibold pr-4 pt-2">
                    $9
                  </h3>
                </div>
              </div>
              <hr className="text-gray-400 mx-6" />
              <div className="flex justify-between my-4">
                <h2 className="text-lg font-semibold pl-4">Total Amount</h2>
                <h2 className="text-lg font-semibold pr-4">$28</h2>
              </div>
            </div>
            <button
              onClick={() => navigate("paymentsuccess")}
              className="flex justify-center gap-3 w-full bg-gray-800 hover:bg-black rounded-xl text-white text-sm p-2 my-6 font-medium"
            >
              <div>Complete Payment</div>
              <FaArrowRight className="my-auto" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentMethod;
