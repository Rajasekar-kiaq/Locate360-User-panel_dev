import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentSelectionBooking = () => {

    const {state}=useLocation();
    const navigate = useNavigate();

    const price = Number(state?.price || 0);
    const passTotal =Number(state?.passengerTotal || 0);
    const convenienceFee =130;
    const total = convenienceFee + price * passTotal;

    const [selectedPayment, setSelectedPayment] = useState(null);
    const [paymentError, setPaymentError] = useState("");

    const handleConfirmPayment = () => {
       if (!selectedPayment) {
        setPaymentError("Please select a payment method to continue");
        return;
      }
      setPaymentError("");

    const ticketData = {
        type: state?.type,
        serviceName: state?.flightName || state?.hotelName || state?.busName,
        flightName: state?.flightName,
        hotelName: state?.hotelName,
        busName: state?.busName,
        passenger: state?.passenger,
        departure: state?.departure,
        arrival: state?.arrival,
        date:state?.date,
        checkin: state?.checkin,
        checkout: state?.checkout,
        nights: state?.nights,
        rooms: state?.rooms,
        adult: state?.adult,
        child: state?.child,
        infant: state?.infant,
        price: price,
        total: total,
        bookingId: "BK" + Date.now(),
        bookingDate: new Date().toLocaleString(),
        paymentMethod: selectedPayment,
    };


    localStorage.setItem("viewTicket", JSON.stringify(ticketData));

    navigate("ConfirmBooking",{
    state: {
        passenger: state?.passenger,
        flightName: state?.flightName || state?.hotelName || state?.busName,
        bookingId: state?.bookingId,
        },
    });
    };

  return (
    <>
      <div className="bg-blue-50 min-h-screen flex items-center justify-center">
        {/* main div */}
        <div className="w-full max-w-lg shadow-2xl my-5">
          <div className="my-4">
            <p className="font-semibold">
              <button onClick={()=>navigate(-1)} className="border-none py-1 px-2 cursor-pointer hover:underline">
                <i class="ri-arrow-left-line"></i> Back to Passenger Details
              </button>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-3">
            <div className="text-center my-2">
              <h1 className="text-3xl font-bold">Complete Your Payment</h1>
              <p className="text-gray-500 text-sm">
                You're one step away from Ticket booking Confirm
              </p>
            </div>
            <div className="bg-blue-50 m-2 p-4 border border-blue-400 rounded-xl">
              <div className="flex gap-1 ">
                <p className="text-xl">🧾</p>
                <h1 className="font-bold text-lg">Booking Summary</h1>
              </div>
              <div className="my-2">
                <table className="w-full">
                  <tbody>
                    <tr>
                      <td className="text-gray-600 text-sm">Price:</td>
                      <td className="text-right font-semibold">&#8377; {price}</td>
                    </tr>
                    <tr>
                      <td className="text-gray-600 text-sm">Arrival:</td>
                      <td className="text-right font-semibold">{state.arrival}</td>
                    </tr>
                  </tbody>
                </table>

                <hr className="w-full my-3 text-blue-300" />

                <table className="w-full">
                  <tbody>
                    <tr>
                      <td className="text-gray-600 text-sm">Convinience Fees:</td>
                      <td className="text-right font-semibold">
                        &#8377; {convenienceFee}
                      </td>
                    </tr>
                    <tr>
                      <td className="text-gray-600 text-sm">Total Passengers:</td>
                      <td className="text-right font-semibold">
                        {passTotal}
                      </td>
                    </tr>
                    <tr>
                      <td className="text-gray-600 text-sm">Convinience Fees + Price * passengers:</td>
                      <td className="text-right font-semibold">
                        &#8377; {convenienceFee} + {price} * {passTotal}
                      </td>
                    </tr>
                  </tbody>
                </table>

                <hr className="w-full my-3 text-blue-300" />
                <table className="w-full">
                  <tbody>
                    <tr>
                      <td className="font-bold text-xl">TOTAL:</td>
                      <td className="text-right text-purple-600 font-bold">
                        &#8377; {total}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payment card */}

            <div className="m-2">
              <span className="flex gap-1">
                <p className="text-lg">💳</p>
                <h1 className="text-lg font-bold">Payment Method</h1>
              </span>

              <div className="py-2">
                <div className="border border-gray-400 hover:bg-gray-200 rounded-md flex p-2 justify-between my-2">
                  <div className="flex gap-2 cursor-pointer">
                    <p className="text-xl">
                      <i class="ri-bank-card-line"></i>
                    </p>
                    <p>UPI Payment</p>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <button className="bg-gray-200 rounded-md py-1 px-3 cursor-pointer hover:bg-gray-300" onClick={() =>{setSelectedPayment("gpay"); setPaymentError("")}}>
                      GPay
                    </button>
                    <button className="bg-gray-200 rounded-md py-1 px-3 cursor-pointer hover:bg-gray-300"onClick={() => {setSelectedPayment("phonepe"); setPaymentError("");}}>
                      PhonrPe
                    </button>
                  </div>
                </div>

                <div className="border border-gray-400 hover:bg-gray-200 rounded-md flex justify-between p-2 my-2">
                  <div className="flex gap-2 cursor-pointer">
                    <p className="text-xl">
                      <i class="ri-bank-card-line"></i>
                    </p>
                    <p>Creadit/Debit Card</p>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <button className="bg-gray-200 rounded-md py-1 px-3 cursor-pointer hover:bg-gray-300"onClick={() => {setSelectedPayment("visa"); setPaymentError("");}}>
                      Visa
                    </button>
                    <button className="bg-gray-200 rounded-md py-1 px-3 cursor-pointer hover:bg-gray-300"onClick={() => {setSelectedPayment("mastercard"); setPaymentError("");}}>
                      MasterCard
                    </button>
                  </div>
                </div>

                <div className="border border-gray-400 hover:bg-gray-200 rounded-md flex justify-between p-2 my-2 cursor-pointer">
                  <div className="flex gap-2" onClick={() => {setSelectedPayment("netbanking"); setPaymentError("");}}>
                    <p className="text-xl">
                      <i class="ri-bank-card-line"></i>
                    </p>
                    <p>Net Banking</p>
                  </div>
                </div>
              </div>
                {/* payment error message */}
                {paymentError && (<p className="text-red-500 text-sm mt-2 text-center font-semibold">{paymentError}</p>)}
            </div>

            <div className="px-2 pb-5">
              <p className="text-sm text-center my-4">
                I agree to the{" "}
                <a href="" className="text-purple-800 font-semibold">
                  Subscription
                </a>{" "}
                and{" "}
                <a href="" className="text-purple-800 font-semibold">
                  Auto-renewal Policy
                </a>
              </p>

              <button onClick={handleConfirmPayment} className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full rounded-lg p-2 text-white">
                Confirm Payment &#8377; {total}
              </button>

              <p className="text-xs text-center text-gray-400 my-2">
                <i class="ri-information-line"></i> Your subscription will
                activated immediately after payment
              </p>

              <span className="text-xs text-center text-gray-400 my-2">
                <p>
                  💡 Demo: Click "Pay Securely" to simulate successful payment
                </p>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentSelectionBooking;
