import React from "react";

const BookingConfirmed = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-lg">
        <div className="flex justify-center mb-4">
          <div className="h-16 w-16 flex items-center justify-center rounded-full bg-green-100">
            <span className="text-green-600 text-4xl">✓</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center">Booking Confirmed!</h1>
        <p className="text-gray-500 text-center mb-8">
          Your ticket has been booked successfully
        </p>
        <div className="bg-gray-100 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-bold mb-4">Ticket Details</h2>

          <div className="flex justify-between text-gray-700 mb-3">
            <p className="font-medium">Booking ID</p>
            <p>BK1764076216940</p>
          </div>

          <div className="flex justify-between text-gray-700 mb-3">
            <p className="font-medium">Passenger</p>
            <p>MSK</p>
          </div>

          <div className="flex justify-between text-gray-700">
            <p className="font-medium">Travel</p>
            <p>IndiGo 6E-2345</p>
          </div>
        </div>
        <div className="flex gap-4 mb-4">
          <button className="w-1/2 py-0 border rounded-xl text-gray-700 font-medium">
            Download
          </button>
          <button className="w-1/2 py-0 border rounded-xl text-gray-700 font-medium">
            Share
          </button>
        </div>

        <button className="w-full bg-black text-white py-0 rounded-xl font-medium">
          Done
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmed;