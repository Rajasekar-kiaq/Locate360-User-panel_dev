import React from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { TbDeviceTvOld } from "react-icons/tb";
import { FaArrowRight } from "react-icons/fa6";
import { MdOutlineElectricBolt } from "react-icons/md";
import { IoShareSocialOutline, IoWaterOutline } from "react-icons/io5";
import { BsFire } from "react-icons/bs";
import { AiOutlineInsurance } from "react-icons/ai";
import { FaMobileAlt } from "react-icons/fa";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

const BillsRecharge = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const billData = [
    {
      name: "mobile",
      logo1: FaMobileAlt,
      logo2: FaArrowRight,
      bg1: "bg-green-600 bg-linear-to-r from-green-400 to-green-600",
      bg2: "bg-green-200 text-green-600",
      title: "Mobile",
      details: "Enter your details below",
      button: "Fetch Bill",
      fields: [
        {
          id: 1,
          label: "Mobile Number",
          name: "Mobilenumber",
          type: "number",
          placeholder: "1234567890",
          validation: { required: "This field is required" },
        },
        {
          id: 2,
          label: "Service Provider",
          name: "Provider",
          type: "text",
          placeholder: "Jio",
          validation: { required: "This field is required" },
        },
      ],
    },
    {
      name: "electricity",
      logo1: MdOutlineElectricBolt,
      logo2: FaArrowRight,
      bg1: "bg-orange-600 bg-linear-to-r from-orange-400 to-orange-600",
      bg2: "bg-orange-200 text-orange-900",
      title: "Electricity",
      details: "Enter your details below",
      button: "Fetch Bill",
      fields: [
        {
          id: 1,
          label: "Consumer Number",
          name: "Consumernumber",
          type: "number",
          placeholder: "1234567890",
          validation: { required: "This field is required" },
        },
        {
          id: 2,
          label: "Service Provider",
          name: "Provider",
          type: "text",
          placeholder: "TNEB",
          validation: { required: "This field is required" },
        },
      ],
    },
    {
      name: "dth",
      logo1: TbDeviceTvOld,
      logo2: FaArrowRight,
      bg1: "bg-violet-600 bg-linear-to-r from-purple-400 to-violet-600",
      bg2: "bg-violet-200 text-violet-900",
      title: "DTH",
      details: "Enter your details below",
      button: "Fetch Bill",
      fields: [
        {
          id: 1,
          label: "Customer Id / RMN",
          name: "Customerid",
          type: "number",
          placeholder: "1234567890",
          validation: { required: "This field is required" },
        },
        {
          id: 2,
          label: "Service Provider",
          name: "Provider",
          type: "text",
          placeholder: "Airtel",
          validation: { required: "This field is required" },
        },
      ],
    },
    {
      name: "water",
      logo1: IoWaterOutline,
      logo2: FaArrowRight,
      bg1: "bg-blue-600 bg-linear-to-r from-blue-400 to-blue-600",
      bg2: "bg-blue-200 text-blue-900",
      title: "Water",
      details: "Enter your details below",
      button: "Fetch Bill",
      fields: [
        {
          id: 1,
          label: "Consumer Number/ID",
          name: "Consumernumber",
          type: "number",
          placeholder: "1234567890",
          validation: { required: "This field is required" },
        },
        {
          id: 2,
          label: "Service Provider",
          name: "Provider",
          type: "text",
          placeholder: "Delhi Jal Board",
          validation: { required: "This field is required" },
        },
      ],
    },
    {
      name: "gas",
      logo1: BsFire,
      logo2: FaArrowRight,
      bg1: "bg-red-600 bg-linear-to-r from-red-400 to-red-600",
      bg2: "bg-red-200 text-red-900",
      title: "Gas",
      details: "Enter your details below",
      button: "Fetch Bill",
      fields: [
        {
          id: 1,
          label: "Consumer Number",
          name: "Consumernumber",
          type: "number",
          placeholder: "1234567890",
          validation: { required: "This field is required" },
        },
        {
          id: 2,
          label: "Service Provider",
          name: "Provider",
          type: "text",
          placeholder: "Indraprastha Gas Limited (IGL)",
          validation: { required: "This field is required" },
        },
      ],
    },
    {
      name: "insurance",
      logo1: AiOutlineInsurance,
      logo2: FaArrowRight,
      bg1: "bg-violet-600 bg-linear-to-r from-purple-400 to-violet-600",
      bg2: "bg-violet-300 text-violet-900",
      title: "Insurance",
      details: "Enter your details below",
      button: "Fetch Bill",
      fields: [
        {
          id: 1,
          label: "Policy Number",
          name: "Policynumber",
          type: "number",
          placeholder: "1234567890",
          validation: { required: "This field is required" },
        },
        {
          id: 2,
          label: "Insurer/Insurance Provider",
          name: "Provider",
          type: "text",
          placeholder: "LIC",
          validation: { required: "This field is required" },
        },
      ],
    },
  ];

  const filterBill = billData.find((item) => item.name === id);

  const billInfo = [
    {
      type: "mobile",
      Customerid: "1234567890",
      Provider: "Jio",
      accnumber: "21123456",
      name: "Jhon Doe",
      period: "Nov 2025",
      amtpay: 249,
      convenience: 9,
      
    },
    {
      type: "electricity",
      Customerid: "1234567890",
      Provider: "TNEB",
      accnumber: "2109898856",
      name: "Michael Jhonson",
      period: "Apr 2025",
      amtpay: 300,
      convenience: 9,
    },
    {
      type: "dth",
      Customerid: "1234567890",
      Provider: "",
      accnumber: "21123456",
      name: "Jhon Doe",
      period: "Nov 2025",
      amtpay: 356,
      convenience: 9,
    },
    {
      type: "gas",
      Customerid: "1234567890",
      Provider: "IGL",
      accnumber: "838999098",
      name: "Priya sharma",
      period: "Jan 2025",
      amtpay: 899,
      convenience: 9,
    },
    {
      type: "water",
      Customerid: "1234567890",
      Provider: "Delhi Jal Board",
      accnumber: "290433456",
      name: "Maria Brown",
      period: "Oct 2025",
      amtpay: 156,
      convenience: 9,
    },
    {
      type: "insurance",
      Customerid: "1234567890",
      Provider: "LIC",
      accnumber: "990934596",
      name: "Robert Williams",
      period: "Feb 2025",
      amtpay: 105,
      convenience: 9,
    },
  ];

  const [bill, setBill] = useState(false);
  const [selectBill, setSelectBill] = useState(null);

  const onSubmit = (data) => {
    let customerData = "";
    if (data.Customerid) customerData = data.Customerid;
    if (data.Consumernumber) customerData = data.Consumernumber;
    if (data.Mobilenumber) customerData = data.Mobilenumber;
    if (data.Policynumber) customerData = data.Policynumber;

    const providerData = data.Provider?.toLowerCase().trim();

    const billDetail = billInfo.find(
      (item) =>
        item.type === id &&
        item.Customerid === customerData &&
        item.Provider.toLowerCase().includes(providerData),
    );
    if (!billDetail) {
      toast.error("Bill not found");
    } else {
      setSelectBill(billDetail);
      setBill(true);
      navigate(`/billtravelbooking/${id}`);
    }
    reset();
  };

  return (
    <>
      <ToastContainer />
      {!bill && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex justify-center items-center">
            <div className="w-full md:max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto my-8 rounded-xl shadow-xl bg-white ">
              <div className={`${filterBill.bg1} rounded-t-xl`}>
                <div className="flex justify-start gap-2 p-4">
                  <div className={`${filterBill.bg2} rounded-3xl my-auto p-3`}>
                    <filterBill.logo1 className="my-auto" />
                  </div>
                  <div className="flex flex-col">
                    <h2 className="font-bold text-lg text-white">
                      {filterBill.title}
                    </h2>
                    <h3 className="font-normal text-sm text-white">
                      {filterBill.details}
                    </h3>
                  </div>
                </div>
              </div>
              <div className="mx-6 mt-8">
                {filterBill.fields.map((field) => (
                  <div key={field.id}>
                    <label className="block">
                      <h3 className="text-sm font-semibold">{field.label}</h3>
                    </label>
                    <input
                      type={field.type}
                      {...register(field.name, field.validation)}
                      className="border border-gray-300 w-full text-sm rounded p-1 my-1 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      placeholder={field.placeholder}
                    />
                    {errors[field.name] && (
                      <p className="text-red-700 font-normal text-xs">
                        {errors[field.name].message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mx-6">
                <button
                  type="submit"
                  className="my-4 bg-gray-800 hover:bg-black rounded-xl w-full flex justify-center gap-3 p-2 cursor-pointer"
                >
                  <h2 className="font-semibold text-white text-xs md:text-sm">
                    {filterBill.button}
                  </h2>
                  <filterBill.logo2 className="my-auto text-xs md:text-sm text-white " />
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {bill && selectBill && (
        <div className="flex justify-center items-center">
          <div className=" w-full max-w-6xl mx-2 my-8 rounded-xl shadow-xl bg-white">
            <div className="flex justify-start gap-2 m-4">
              <div className={`${filterBill.bg2}  rounded-3xl my-auto p-3`}>
                <filterBill.logo1 className="my-auto" />
              </div>
              <h2 className="font-bold text-lg my-auto">Bill Details</h2>
            </div>
            <div className="mx-6 my-6 bg-gray-100 rounded-xl">
              <div className="flex flex-col gap-3 py-4 px-4">
                <div className="flex justify-between px-4">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Account Number
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm ">
                    {selectBill.accnumber}
                  </h3>
                </div>
                <div className="flex justify-between px-4">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Consumer Name
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm">
                    {selectBill.name}
                  </h3>
                </div>
                <div className="flex justify-between px-4">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Service Provider
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm">
                    {selectBill.Provider}
                  </h3>
                </div>
                <div className="flex justify-between px-4">
                  <h3 className="font-medium text-xs md:text-sm text-gray-700">
                    Billing period
                  </h3>
                  <h3 className="font-semibold text-xs md:text-sm">
                    {selectBill.period}
                  </h3>
                </div>
                <hr className="mx-4 text-gray-300" />
                <div className="flex justify-between px-4">
                  <h3 className="font-semibold text-sm md:text-lg">
                    Amount Payable
                  </h3>
                  <h3 className="font-semibold text-sm md:text-lg">
                    ₹{selectBill.amtpay} 
                  </h3>
                </div>
              </div>
            </div>
            <div className="mx-6">
              <button
                onClick={() =>
                  navigate("/paymentmethod", {
                    state: {
                      amount: selectBill.amtpay,
                      convenience: selectBill.convenience,
                      type: filterBill.title,
                      Provider: selectBill.Provider,
                      accnumber: selectBill.accnumber,
                      logo1: billData.logo1,
                      bg1: billData.bg1,
                      bg2: billData.bg2,
                    },
                  })
                }
                className="my-4 bg-gray-800 hover:bg-black rounded-xl w-full flex justify-center gap-3 p-1 cursor-pointer"
              >
                <h2 className="font-semibold text-white text-xs md:text-sm">
                  Pay Now
                </h2>
                <FaArrowRight className="my-auto text-white" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BillsRecharge;
