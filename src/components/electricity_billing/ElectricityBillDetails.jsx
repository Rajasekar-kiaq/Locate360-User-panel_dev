import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ElectricityBillDetails = () => {

  const navigate =useNavigate();
  const {state} = useLocation();

  const billValue =[{
    accNo: state?.accNo,
    provider : state?.provider,

  }]

  return (
    <>
      <div className="m-10 bg-white rounded-2xl shadow-2xl">
        <div className="rounded-t-2xl ps-5 pt-5 ">
          <div className="flex gap-1.5 items-center ">
            <span className="text-xl w-10 h-10 p-2 bg-yellow-100 text-yellow-600 rounded-full ">
              <i class="ri-flashlight-line"></i>
            </span>

            <h1 className="text-xl font-bold">Bill Details</h1>
          </div>
        </div>

        <div className="rounded-2xl bg-gray-200 border border-gray-400 m-5">
          {billValue.map((item)=>(
            <div className="w-full flex justify-between p-3">
            <table class="table-auto w-full text-gray-600 font-semibold text-md border-separate border-spacing-3">
              <tbody>
                <tr>
                  <td className="text-left">Account Number</td>
                  <td className="text-right">{item.accNo}</td>
                </tr>
                <tr>
                  <td className="text-left">Consumer Name</td>
                  <td className="text-right">Hohn Doe</td>
                </tr>
                <tr>
                  <td className="text-left">Service Provider</td>
                  <td className="text-right">{item.provider}</td>
                </tr>
                <tr>
                  <td className="text-left">Billing Period</td>
                  <td className="text-right">Nav 2025</td>
                </tr>
              </tbody>
            </table>
          </div>
          ))}
          

          <hr className="text-gray-300 mx-5" />
          <div className="flex justify-between font-bold mx-3 p-3">
            <p className="text-xl">Amount Payable</p>
            <p>&#8377; 914</p>
          </div>
        </div>

        <div className="mx-5">
          <button className="bg-gray-900 mb-5 rounded-md text-white w-full py-2">
            Pay Now - &#8377; 914 <i class="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </>
  );
};


export default ElectricityBillDetails;
