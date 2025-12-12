import React, { useState } from "react";


const MoviePaymentMethodPage = () => {
const [processing, setProcessing] = useState(false);

const handlePayment = () => {
setProcessing(true);

setTimeout(() => {
window.location.href = "/booking-confirmed";
}, 2000);

};

const paymentOptions = [
"Credit / Debit Card",
"UPI Payment",
"Net Banking",
"Digital Wallets",
];

return (

<div className="w-full min-h-screen bg-gray-100 flex flex-col items-center py-10">    
<div className="w-full h-[260px] bg-gradient-to-r from-purple-700 to-pink-600 text-white flex flex-col justify-end p-10 shadow-lg">
	<span className="inline-block px-3 py-1 text-x bg-purple-200 text-purple-700 rounded-full mb-2">
           🗒️  New Booking
        </span>
        <h1 className="text-4xl font-semibold">The Quantum Paradox</h1>
        <p className="text-gray-200 text-sm mt-2">2h 30m • UA • 2025</p><br></br>
        <p>Experience the ultimate ciematic adventure with state-of-the-art sound and</p>
      </div> 
      <div className="w-full bg-white p-4 mt-4 rounded-lg shadow-md">
  <div className="flex items-center justify-between text-sm font-medium">
    <p className="text-purple-600">Select Show</p>
    <span className="text-gray-400">›</span>
 <p className="text-purple-600">Select Seats</p>
    <span className="text-gray-400">›</span>
<p className="text-purple-600">Food & Drinks</p>
    <span className="text-gray-400">›</span>
<p className="text-purple-600">4 Payment</p>
</div>
</div>
<div className="w-[90%] md:w-[80%] lg:w-[60%] bg-white rounded-2xl shadow p-6 mb-8">      
    <h2 className="text-xl font-bold mb-5 flex items-center gap-2">      
      💳 Payment Method      
    </h2>      {paymentOptions.map((method, index) => (      
  <div      
    key={index}      
    className="w-full border rounded-xl p-4 mb-3 flex justify-between items-center hover:bg-gray-50 cursor-pointer"      
  >      
    <div className="flex items-center gap-3 text-gray-700">      
      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-lg">      
        💳      
      </div>      
      <span className="text-base">{method}</span>      
    </div>      

    {processing && index === 1 ? (      
      <div className="flex items-center gap-2 text-gray-500 text-sm">      
        <Loader className="animate-spin" size={18} /> Processing booking...      
      </div>      
    ) : (      
      <span className="text-gray-400 text-sm"></span>      
    )}      
  </div>      
))}

  </div>  

  <div className="w-[90%] md:w-[80%] lg:w-[60%] bg-white rounded-2xl shadow p-6">      
    <h2 className="text-xl font-bold mb-5"> Booking Summary</h2>    
      <p className="font-semibold text-lg">The Quantum Paradox</p>      
<p className="text-gray-500 text-sm mb-4">Sci-Fi, Thriller</p> 
<p>4.5</p>        
<div className="space-y-3 text-sm">         
  <div className="flex justify-between">      
    <span> PVR Cinemas Downtown</span>      
    <span>Tomorrow • 10:00 AM</span>      
  </div>      
  <div className="flex justify-between">      
    <span>Selected Seats</span>   
    <b>B8, A11, B11, A12, B12</b>      
  </div>         
  <div className="flex justify-between">      
    <span>Tickets</span> <br></br>     
    <b>₹1000</b>      
  </div>      
<div className="mt-4 border-t pt-3">      
    <h3 className="font-semibold mb-2"> Food & Beverages</h3>      

    <div className="flex justify-between">      
      <span>Popcorn (Large) x 1</span>      
      <b>₹250</b>      
    </div>      

    <div className="flex justify-between">      
      <span>Popcorn (Medium) x 1</span>      
      <b>₹150</b>      
    </div>      

    <div className="flex justify-between">      
      <span>Coke (Large) x 1</span>      
      <b>₹120</b>      
    </div>      

    <div className="flex justify-between mt-2 font-medium">      
      <span>Food Total</span>      
      <b>₹520</b>      
    </div> 
    <hr />  
     <div className="flex justify-between mt-2 font-medium">      
      <span>SubTotal</span>      
      <b>₹1520</b>      
    </div>
     <div className="flex justify-between mt-2 font-medium">      
      <span>Convenience Fee</span>      
      <b>₹76</b>      
    </div>   
  </div>      
<div className="flex justify-between font-bold border-t mt-4 pt-3">      
    <span>Total Amount</span>      
    <span className="text-green-600 text-xl">      
      <b>₹1596</b>      
    </span>      
  </div>      
</div>
<button      
  onClick={handlePayment}      
  className="w-full mt-0 py-0 bg-green-600 text-white rounded-xl font-semibold text-lg hover:bg-green-700"      
>      
  {processing ? "Processing..." : "Confirm Booking"}      
</button>      

<button className="w-full mt-0 py-0 rounded-xl border text-gray-600 hover:bg-gray-50">      
  ← Back      
</button>

  </div>      
</div>    );
};

export default MoviePaymentMethodPage;