import React from "react";
import { HiOutlineDeviceMobile } from "react-icons/hi";
import { LuCreditCard } from "react-icons/lu";
import { AiTwotoneBank } from "react-icons/ai";
import { LuWallet } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import PaymentComp from "@/components/bills_recharge/PaymentComp";

const PaymentMethod = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [payment, setPayment] = useState("");

  const { amount, type, Provider, accnumber, id, convenience, } = state;

  const handlePayment = () => {
    const transactionId = "TXN" + Date.now();

    navigate("/paymentsuccess", {
      state: {
        transactionId,
        type: type,
        amount,
        convenience,
        payment,
        date: new Date().toLocaleString(),
      },
    });
  };
  return (
    <>
      <div className="flex justify-center items-center mx-2">
        <div className="w-full max-w-6xl mx-auto my-6 rounded-xl shadow-xl">
          <h2 className="font-bold text-lg md:text-xl p-5">
            Choose Payment Method
          </h2>
          <div className="flex flex-col mx-6 gap-3">
            <PaymentComp
              icon={<HiOutlineDeviceMobile />}
              label="UPI"
              detail="Pay using any UPI app"
              value="UPI"
              selected={payment}
              onSelect={setPayment}
              bgText="bg-purple-200 text-purple-800"
            />
            <PaymentComp
              icon={<LuCreditCard />}
              label="Credit / Debit Card"
              detail=" Visa, Mastercard, Amex"
              value="Credit"
              selected={payment}
              onSelect={setPayment}
              bgText="bg-blue-200 text-blue-800"
            />
            <PaymentComp
              icon={<AiTwotoneBank />}
              label="Net Banking"
              detail=" All major banks supported"
              value="Net Banking"
              selected={payment}
              onSelect={setPayment}
              bgText="bg-green-200 text-green-800"
            />
            <PaymentComp
              icon={<LuWallet />}
              label="Wallet"
              detail="Paytm, Phonepe, Google Pay"
              value="Wallet"
              selected={payment}
              onSelect={setPayment}
              bgText="bg-orange-200 text-orange-800"
            />

            <div className="border border-gray-400 rounded-xl mt-4 bg-gray-100 ">
              <div className="flex flex-col my-4">
                <div className="flex justify-between">
                  <h3 className="text-sm text-gray-700 font-semibold pl-4 ">
                    Amount
                  </h3>
                  <h3 className="text-sm text-gray-900 font-semibold pr-4">
                    ₹{amount}
                  </h3>
                </div>
                <div className="flex justify-between">
                  <h3 className="text-sm text-gray-700 font-semibold pl-4 pt-2">
                    Convenience Fee
                  </h3>
                  <h3 className="text-sm text-gray-900 font-semibold pr-4 pt-2">
                    ₹{convenience}
                  </h3>
                </div>
              </div>
              <hr className="text-gray-400 mx-6" />
              <div className="flex justify-between my-4">
                <h2 className="text-lg font-semibold pl-4">Total Amount</h2>
                <h2 className="text-lg font-semibold pr-4">₹{amount + convenience}</h2>
              </div>
            </div>
            <button
              onClick={handlePayment}
              className="flex justify-center gap-3 w-full bg-gray-800 cursor-pointer hover:bg-black rounded-xl text-white text-sm p-2 my-6 font-medium"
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
