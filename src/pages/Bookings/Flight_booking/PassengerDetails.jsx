import React from "react";
import { useNavigate } from "react-router-dom";

const PassengerDetails = () => {
  const navigate =useNavigate();
  return (
    <>
      <div className="m-10 ">
        <div className="bg-white shadow-2xl p-4 rounded-2xl">
          <h1 className="text-2xl font-bold">Passenger Details</h1>
          <div className="grid my-2">
            <span className="font-semibold">Full Name</span>
            <input type="text" placeholder="" required className="border p-1.5 rounded-md border-gray-300 outline-0" />
          </div>
          <div className=" flex gap-3 justify-between my-2">
            <div className="grid w-full">
              <span className="font-semibold">Age</span>
              <input type="text" maxLength={2} required className="border p-1.5 rounded-md border-gray-300 outline-0"/>
            </div>
            <div className="grid w-full">
              <span className="font-semibold">Gender</span>
              <div className="border p-1.5 rounded-md border-gray-300 justify-between">
                  <form action="" method="post" className="">
                    <form className="">
                      <label>
                        <input type="radio" name="gender" value="male" /> Male
                      </label>
                      <label className="mx-5">
                        <input type="radio" name="gender" value="female"/> Female
                      </label>
                      <label>
                        <input type="radio" name="gender" value="trans" /> Trans
                      </label>
                    </form>
                  </form>
              </div>
              
            </div>
          </div>
          <div className="grid">
            <span className="font-semibold">Email</span>
            <input
              type="email"
              placeholder=""
              required
              className="border p-1.5 rounded-md border-gray-300 outline-0"
            />
          </div>
          <div className="grid my-2">
            <span className="font-semibold">Phone</span>
            <input type="text" placeholder="" required maxLength={10} className="border p-1.5 rounded-md border-gray-300 outline-0"/>
          </div>

          <button className="bg-black text-white p-2 my-4 w-full rounded-lg cursor-pointer" onClick={()=>navigate()}>Proceed to Payment <i class="ri-arrow-right-line"></i></button>
        </div>
      </div>
    </>
  );
};

export default PassengerDetails;
