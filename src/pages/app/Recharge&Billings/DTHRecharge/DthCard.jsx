import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PiTelevisionSimpleBold } from "react-icons/pi";
<<<<<<< HEAD
import { useForm } from "react-hook-form";
import { FaArrowRight } from "react-icons/fa6";

const DthCard = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      accNumber: "",
      provider: "",
    },
  });
=======
import { FaArrowRight } from "react-icons/fa6";

const DthCard = () => {
  const [customerId, setCustomerId] = useState("");
  const [provider, setProvider] = useState("");
>>>>>>> 20b88eb8973951fc19d2fbaaf9275fe683ef6e46

  const navigate = useNavigate();

  const [data, setData] = useState([
    {
      id: 1,
      accNumber: "1180766",
      name: "Jhon Doe",
      provider: "Airtel Digital TV",
      period: "Nov 2025",
      amtPay: "$91",
    },
    {
      id: 2,
      accNumber: "1180777",
      name: "James Smith",
      provider: "Tata Play",
      period: "Dec 2025",
      amtPay: "$110",
    },
    {
      id: 3,
      accNumber: "1188653",
      name: "Michael Jhonson",
      provider: "Dish TV",
      period: "Jan 2026",
      amtPay: "$95",
    },
    {
      id: 4,
      accNumber: "1180799",
      name: "Robert Williams",
      provider: "Sun Direct",
      period: "Feb 2026",
      amtPay: "$136",
    },
    {
      id: 5,
      accNumber: "1180722",
      name: "Maria Brown",
      provider: "d2h",
      period: "Mar 2026",
      amtPay: "$102",
    },
  ]);

<<<<<<< HEAD
  const fetchBill = (item) => {
    const matchBill = data.find(
      (bill) =>
        bill.accNumber === item.accNumber && bill.provider === item.provider,
    );
    if (matchBill) {
      navigate("/billdetails", { state: matchBill });
=======
  const fetchBill = () => {
    const matchBill = data.find(
      (bill) => bill.accNumber === customerId && bill.provider === provider
    );
    if (matchBill) {
      navigate("/billDetails", { state: matchBill });
    } else {
      alert("Bill not found");
>>>>>>> 20b88eb8973951fc19d2fbaaf9275fe683ef6e46
    }
  };

  return (
    <>
<<<<<<< HEAD
      <form onSubmit={handleSubmit(fetchBill)}>
        <div className="flex justify-center items-center">
          <div className="w-full max-w-6xl mx-auto my-8 rounded-xl shadow-xl bg-white ">
            <div className="bg-violet-600 rounded-t-xl bg-linear-to-r from-purple-400 to-violet-600">
              <div className="flex justify-start gap-2 p-4">
                <div className="bg-purple-300 rounded-3xl my-auto p-3">
                  <PiTelevisionSimpleBold className="my-auto text-white" />
                </div>
                <div className="flex flex-col">
                  <h2 className="font-bold text-lg text-white">DTH</h2>
                  <h3 className="font-normal text-sm text-white">
                    Enter your details below
                  </h3>
                </div>
              </div>
            </div>
            <div className="mx-6 mt-8">
              <label className="block">
                <h3 className="text-sm font-semibold">Customer Id / RMN</h3>
              </label>
              <input
                {...register("accNumber", {
                  required: "This Field is Required",
                })}
                className="border border-gray-300 w-full text-sm rounded p-1 my-1"
                placeholder="1234567"
              />
              {errors.accNumber && (
                <p className="text-red-700 font-normal text-xs">
                  This field is Required
                </p>
              )}
            </div>
            <div className="mx-6 my-4">
              <label className="block">
                <h3 className="text-sm font-semibold">Service Provider</h3>
              </label>
              <input
                {...register("provider", {
                  required: "This Field is Required",
                })}
                className="border border-gray-300 w-full text-sm rounded p-1 my-1"
              />
              {errors.provider && (
                <p className="text-red-700 font-normal text-xs ">
                  This field is Required
                </p>
              )}
            </div>
            <div className="mx-6">
              <button
                type="submit"
                className="my-4 bg-gray-800 hover:bg-black rounded-xl w-full flex justify-center gap-3 p-1"
              >
                <h2 className="font-semibold text-white text-xs md:text-sm">
                  Fetch Bill
                </h2>
                <FaArrowRight className="my-auto text-xs md:text-sm text-white" />
              </button>
            </div>
          </div>
        </div>
      </form>
=======
      <div className="flex justify-center items-center">
        <div className="w-full max-w-6xl mx-auto my-8 rounded-xl shadow-xl bg-white ">
          <div className="bg-violet-600 rounded-t-xl bg-linear-to-r from-purple-400 to-violet-600">
            <div className="flex justify-start gap-2 p-4">
              <div className="bg-purple-300 rounded-3xl my-auto p-3">
                <PiTelevisionSimpleBold className="my-auto text-white" />
              </div>
              <div className="flex flex-col">
                <h2 className="font-bold text-lg text-white">DTH</h2>
                <h3 className="font-normal text-sm text-white">
                  Enter your details below
                </h3>
              </div>
            </div>
          </div>
          <div className="mx-6 mt-8">
            <label className="block">
              <h3 className="text-sm font-semibold">Customer Id / RMN</h3>
            </label>
            <input
              type="text"
              className="border border-gray-300 w-full text-sm rounded p-1 my-1"
              placeholder="1234567"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
            />
          </div>
          <div className="mx-6 my-4">
            <label className="block">
              <h3 className="text-sm font-semibold">Service Provider</h3>
            </label>
            <input
              type="text"
              className="border border-gray-300 w-full text-sm rounded p-1 my-1"
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
            />
          </div>
          <div className="mx-6">
            <button
              onClick={fetchBill}
              className="my-4 bg-gray-800 hover:bg-black rounded-xl w-full flex justify-center gap-3 p-1"
            >
              <h2 className="font-semibold text-white text-xs md:text-sm">
                Fetch Bill
              </h2>
              <FaArrowRight className="my-auto text-xs md:text-sm text-white" />
            </button>
          </div>
        </div>
      </div>
>>>>>>> 20b88eb8973951fc19d2fbaaf9275fe683ef6e46
    </>
  );
};

export default DthCard;
