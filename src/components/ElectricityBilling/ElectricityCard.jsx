import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const ElectricityCard=()=> {

  const [accNo , setAccNo]=useState("");
  const [provider , setProvider] =useState("");

  const navigate = useNavigate();

  const handleSearch = () =>{
    navigate("ElectricityBillDetails", {
      state:{
        accNo,
        provider,
      }
    })
  }
  return (
    <>
      <div className="m-10">
        <div className="shadow-2xl rounded-b-2xl">
          <div className="bg-yellow-400 rounded-t-2xl">
            <div className="flex gap-1.5 items-center text-white">
              <span className="text-3xl h-15 w-15 p-3 m-3 bg-yellow-300  rounded-full">
                <i class="ri-flashlight-line"></i>
              </span>

              <div className="">
                <h1 className="text-2xl font-bold ">Electricity</h1>
                <p className="text-xs ">Enter your Details below</p>
              </div>
            </div>
          </div>

          <div className="m-5">
            <p className="font-semibold">Account Number / Consumer Number</p>
            <input
              type="text"
              value={accNo}
              placeholder=""
              onChange={(e)=>setAccNo(e.target.value)}
              className="border border-gray-100 p-2 mt-2 rounded-md w-full"
            />

            <p className="font-semibold mt-4">Service Provider</p>
            <input
              type="text "
              value={provider}
              onChange={(e)=>setProvider(e.target.value)}
              className="border border-gray-100 p-2 mt-2 rounded-md w-full"
            />
          </div>
          <div className="mx-5">
            <button onClick={handleSearch} className="bg-cyan-950 mb-5 rounded-md text-white w-full py-2">
              Fetch Bill <i class="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}


export default ElectricityCard;