import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

const PassengerDetails = () => {
  const { state } = useLocation();
  const [passenger, setPassenger]=useState("")
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();


  const generateBookingId = () => {
    return "BK" + Date.now() + Math.floor(Math.random() * 1000);
  };
  const onSubmit= (data) => {
    const bookingId = generateBookingId();
    navigate("PaymentSelectionBooking", {
       state: {flightName: state?.flightName, hotelName:state?.hotelName, busName:state?.busName,price:state?.price,departure:state?.departure,
        arrival:state?.arrival , date:state?.date, adult:state?.adult, child:state?.child, infant:state?.infant,bookingId,  passenger:data.passenger,passengerTotal:state?.passengerTotal}
    });
  };

  const [phone , setPhone] = useState("+91")

  return (
    <>
      <div className="m-10 ">
        <p className="font-semibold">
              <button onClick={()=>navigate(-1)} className="border-none py-1 px-2 cursor-pointer hover:underline">
                <i class="ri-arrow-left-line"></i> Back to Available Page
              </button>
            </p>
        <div className="bg-white shadow-2xl p-4 rounded-2xl">
          <form onSubmit={handleSubmit(onSubmit)}>
            <h1 className="text-2xl font-bold">Passenger Details</h1>
            <div className="grid my-2">
              <span className="font-semibold">Full Name</span>
              <input type="text" placeholder=""value={passenger}
                {...register("passenger", { required: "Name must required", pattern:{value:/^[A-Za-z\s]+$/,message:"only Alphabets allowed"}})}
                onChange={e => setPassenger(e.target.value)} className="border p-1.5 rounded-md border-gray-300 outline-0"/>
              {errors.passenger && (<p className="text-red-500">{errors.passenger.message}</p>)}
            </div>
            <div className=" flex gap-3 justify-between my-2">
              <div className="grid w-full">
                <span className="font-semibold">Age</span>
                <input type="text" maxLength={"2"}
                  className="border p-1.5 rounded-md border-gray-300 outline-0"
                  {...register("age", { required: "Age must required",message:"only Numbers allowed"})}/>
                 {errors.age && (<p className="text-red-500">{errors.age.message}</p>)}
              </div>
              <div className="grid w-full">
                <span className="font-semibold">Gender</span>
                <div className="border p-1.5 rounded-md border-gray-300 justify-between">
                  <form action="" method="post" className="">
                      <label>
                        <input type="radio" name="gender" value="male" {...register("gender", { required: "gender must required"})} /> Male
                      </label>
                      <label className="mx-5">
                        <input type="radio" name="gender" value="female"  {...register("gender", { required: "gender must required"})} />Female
                      </label>
                      <label>
                        <input type="radio" name="gender" value="trans" {...register("gender", { required: "gender must required"})}  /> Trans
                      </label>
                  </form>
                </div>
                {errors.gender && (
                <p className="text-red-500">{errors.gender.message}</p>
              )}
              </div>
            </div>
            <div className="grid">
              <span className="font-semibold">Email</span>
              <input type="email" {...register("email", {required: "Email is required",pattern: {value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Invalid email address",},})} className="border p-1.5 rounded-md border-gray-300 outline-0"/>
              {errors.email && (<p className="text-red-500">{errors.email.message}</p>)}
            </div>
            <div className="grid my-2">
              <span className="font-semibold">Phone</span>
              <input type="tel" value={phone} maxLength={"13"} {...register("number", {required: "Phone number must be required", pattern: {value: /^\+[1-9]\d{1,14}$/,
                    message: "invalid phone number",},})} 
                    onChange={(e)=>{
                      let value=e.target.value;
                      if(!value.startsWith("+")){
                        value= "+" + value.replace(/\D/g, "")
                      }
                      setPhone(value)
                    }}
                    className="border p-1.5 rounded-md border-gray-300 outline-0"/>
              {errors.number && (<p className="text-red-500">{errors.number.message}</p>)}
            </div>

            <button type="submit" className="bg-black text-white p-2 my-4 w-full rounded-lg cursor-pointer">
              Proceed to Payment <i class="ri-arrow-right-line"></i>
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default PassengerDetails;
