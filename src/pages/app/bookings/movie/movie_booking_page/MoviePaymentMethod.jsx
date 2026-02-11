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
import MoviePaymentComp from "@/components/movie_booking_page/MoviePaymentComp";
import { toast, ToastContainer } from "react-toastify";

const MoviePaymentMethod = ({booking,updateBooking}) => {
  const navigate = useNavigate();

  const [payment, setPayment] = useState("");
  const amountToPay = booking.totalPrice + booking.total;
  console.log(amountToPay)

const handlePayment = () => {
  if (!payment) {
    toast.error("Select payment method");
    return;
  }

updateBooking(prev => {
  const movieId = prev.movie.id;
  const theater = prev.theater;
  const date = prev.date;
  const time = prev.time;

  const updatedBookedSeats = {
    ...prev.bookedSeats,
    [movieId]: {
      ...prev.bookedSeats?.[movieId],
      [theater]: {
        ...prev.bookedSeats?.[movieId]?.[theater],
        [date]: {
          ...prev.bookedSeats?.[movieId]?.[theater]?.[date],
          [time]: [
            ...(prev.bookedSeats?.[movieId]?.[theater]?.[date]?.[time] || []),
            ...prev.selectedSeats,
          ],
        },
      },
    },
  };

  localStorage.setItem("bookedSeats", JSON.stringify(updatedBookedSeats));

  return {
    ...prev,
    payment,
    bookedSeats: updatedBookedSeats,
    selectedSeats: [],
  };
});

  navigate("/paymentsuccess", {
    state: {
      transactionId: "TXN" + Date.now(),
      payment,
      date: new Date().toLocaleString(),
      amount: amountToPay ,
    },
  });
};

  return (
    <>
      <div className="flex justify-center items-center">
         <ToastContainer 
                        ariaLabel="Custom notification"
                        position="top-right"
                        autoClose={2000}
                        newestOnTop
                        // closeOnClick={false}
                        pauseOnHover
                        className="mt-4"/>
        <div className="w-full">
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
                value="Upi"
                selected={payment}
                onSelect={setPayment}
                bgText="bg-purple-200 text-purple-800"
              />
              <MoviePaymentComp
                icon={<LuCreditCard />}
                label="Credit / Debit Card"
                detail=" Visa, Mastercard, Amex"
                value="Credit"
                selected={payment}
                onSelect={setPayment}
                bgText="bg-blue-200 text-blue-800"
              />
              <MoviePaymentComp
                icon={<AiTwotoneBank />}
                label="Net Banking"
                detail=" All major banks supported"
                value="Net Banking"
                selected={payment}
                onSelect={setPayment}
                bgText="bg-green-200 text-green-800"
              />
              <MoviePaymentComp
                icon={<LuWallet />}
                label="Wallet"
                detail="Paytm, Phonepe, Google Pay"
                value="Wallet"
                selected={payment}
                onSelect={setPayment}
                bgText="bg-orange-200 text-orange-800"
              />
            </div>
          </div>

          <div className="mx-5">
              <button
                onClick={handlePayment}
                className="flex justify-center  mt-5 font-medium cursor-pointer w-full gap-3 bg-green-500 hover:bg-green-600 rounded-xl text-white text-sm p-3 "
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

