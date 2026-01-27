import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

const PassengerDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const generateBookingId = () => {
    return "BK" + Date.now() + Math.floor(Math.random() * 1000);
  };

  const onSubmit = (data) => {
    const bookingId = generateBookingId();
    navigate("ConfirmBooking", {
      state: {
        passenger: data.name,
        flightName: state?.flightName,
        bookingId,
      },
    });
  };

  return (
    <>
      <div className="m-10 ">
        <div className="bg-white shadow-2xl p-4 rounded-2xl">
          <form onSubmit={handleSubmit(onSubmit)}>
            <h1 className="text-2xl font-bold">Passenger Details</h1>
            <div className="grid my-2">
              <span className="font-semibold">Full Name</span>
              <input
                type="text"
                placeholder=""
                {...register("name", { required: "Name must required" })}
                className="border p-1.5 rounded-md border-gray-300 outline-0"
              />
              {errors.name && (
                <p className="text-red-500">{errors.name.message}</p>
              )}
            </div>
            <div className=" flex gap-3 justify-between my-2">
              <div className="grid w-full">
                <span className="font-semibold">Age</span>
                <input
                  type="text"
                  maxLength={2}
                  required
                  className="border p-1.5 rounded-md border-gray-300 outline-0"
                />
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
                        <input type="radio" name="gender" value="female" />{" "}
                        Female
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
                {...register("email", {
                  required: "email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Invalid email address",
                  },
                })}
                className="border p-1.5 rounded-md border-gray-300 outline-0"
              />
              {errors.email && (
                <p className="text.red">{errors.email.message}</p>
              )}
            </div>
            <div className="grid my-2">
              <span className="font-semibold">Phone</span>
              <input
                type="number"
                {...register("number", {
                  required: "Phone number must be 10 char",
                  pattern: {
                    value: /^[0-9]/,
                    message: "invalid phone number",
                  },
                })}
                maxLength={10}
                className="border p-1.5 rounded-md border-gray-300 outline-0"
              />
              {errors.number && (
                <p className="text-red-500">{errors.number.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="bg-black text-white p-2 my-4 w-full rounded-lg cursor-pointer"
            >
              Proceed to Payment <i class="ri-arrow-right-line"></i>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default PassengerDetails;
