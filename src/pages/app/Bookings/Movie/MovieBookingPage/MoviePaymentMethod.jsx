import React, { useEffect } from "react";
import { MdOutlinePayment } from "react-icons/md";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { FaCheck } from "react-icons/fa6";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { HiOutlineDeviceMobile } from "react-icons/hi";
import { LuCreditCard } from "react-icons/lu";
import { AiTwotoneBank } from "react-icons/ai";
import { FaRegStar } from "react-icons/fa6";
import { LuWallet } from "react-icons/lu";
import MoviePaymentComp from "@/components/MovieBookingPage/MoviePaymentComp";

const MoviePaymentMethod = ({booking,updateBooking}) => {
  const navigate = useNavigate();

  const [payment, setPayment] = useState("");

  const handlePayment = () => {
    const transactionId = "TXN" + Date.now();

    navigate("/paymentsuccess", {
      state: {
        transactionId,
        payment : booking.payment,
        date: new Date().toLocaleString(),
        amount : booking.totalSeatPrice + booking.total
      },
    });
  };


   useEffect(() => {
      updateBooking(prev => ({
        ...prev,
        payment,
      }));

    }, [payment]);

  return (
    <>
      <div className="flex justify-center items-center">
        <div className="w-full md:mx-18 mx-2">
          <div className=" mx-auto rounded-xl">
            <div className="flex justify-start gap-1 mx-5 my-4">
              <MdOutlinePayment className="my-auto h-5 w-5" />
              <h2 className="font-bold text-lg md:text-xl py-auto">
                Payment Method
              </h2>
            </div>
            <div className="flex flex-col mx-6 gap-3 mb-4 pb-4">
              <MoviePaymentComp
                icon={<HiOutlineDeviceMobile />}
                label="UPI"
                detail="Pay using any UPI app"
                value="upi"
                selected={payment}
                onSelect={setPayment}
                bgText="bg-purple-200 text-purple-800"
              />
              <MoviePaymentComp
                icon={<LuCreditCard />}
                label="Credit / Debit Card"
                detail=" Visa, Mastercard, Amex"
                value="credit"
                selected={payment}
                onSelect={setPayment}
                bgText="bg-blue-200 text-blue-800"
              />
              <MoviePaymentComp
                icon={<AiTwotoneBank />}
                label="Net Banking"
                detail=" All major banks supported"
                value="net banking"
                selected={payment}
                onSelect={setPayment}
                bgText="bg-green-200 text-green-800"
              />
              <MoviePaymentComp
                icon={<LuWallet />}
                label="Wallet"
                detail="Paytm, Phonepe, Google Pay"
                value="wallet"
                selected={payment}
                onSelect={setPayment}
                bgText="bg-orange-200 text-orange-800"
              />
            </div>
          </div>

          <div className="">
              <button
                onClick={handlePayment}
                className="flex justify-center  mt-5 font-medium cursor-pointer xl:w-[86%] lg:w-[94%] md:w-[98%] mx-auto gap-3 bg-gray-800 hover:bg-black rounded-xl text-white text-sm p-2 "
              >
                <FaCheck className="my-auto" />
                <div>Continue Booking</div>
              </button>
            </div>
        </div>
      </div>
    </>
  );
};

export default MoviePaymentMethod;
