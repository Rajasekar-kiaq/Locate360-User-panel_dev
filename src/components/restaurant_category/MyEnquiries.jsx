
import React, { useState } from 'react'
import { FaRegUser } from "react-icons/fa";
import { LuPhone } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { LuSend } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa";
import { FiSave } from "react-icons/fi";
import { FiSend } from "react-icons/fi";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { } from 'react-router-dom';
import { useForm } from 'react-hook-form';


const MyEnquiries = ({ setCategory }) => {
  const [active, setActive] = useState("Personal Details")

  const data = [{
    title: "Personal Details",
    Number: 1,
    border: true

  },
  {
    title: "ServiceDetails",
    Number: 2,
    border: true
  },
  {
    title: "Location",
    Number: 3,
    border: true

  },
  {
    title: "Additional Info",
    Number: 4
  }]

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()


  const onSubmit = (data) => {
    console.log(data)
    reset()
    setActive("ServiceDetails")
  }

  return (
    <div className="max-w-md rounded-2xl shadow-lg bg-white overflow-hidden w-fit  ">

      <div className='w-[90%] mx-auto overflow-hidden  '>

        <div className='flex items-center gap-1.5'>
          <p className='w-10 h-10 rounded-full bg-gradient-to-r from-black/80  to-gray-100 flex items-center justify-center text-white'><FiSend /></p>
          <h2 className='font-bold  my-5 text-xl'>Send Enquiry to the Grand Palace Restaurant</h2>
          <button className='-mt-20 bg-gray-200 w-6 h-6 rounded-full
                flex items-center justify-center text-2xl cursor-pointer'
            onClick={() => setCategory("")} >x</button>
        </div>
        <div>
          <p className='text-gray-500  text-sm'>Fill in your details andrequirements.We'll connect you with The Grand Palace Restaurant immediately.</p>
        </div>
        <div className='grid grid-cols-4 gap-5 mt-5 ml-2 '
        >

          {
            data.map((items, index) => {
              return (
                <div className=' '
                  key={index}
                  onClick={() => setActive(items.title)}>

                  <div className=' relative    '
                  >

                    <p className={` ${active === items.title ? "bg-gray-500 text-white" : ""} w-8 h-8 flex items-center justify-center bg-gradient-to-r from-black/60  to-gray-100 rounded-full`}
                    >{items.Number} </p>
                    <p className={`${items.border ? "visible" : "hidden"} border-b-4  border-gray-400 mt-4 ml-10 w-10 absolute top-0 w-[60%] overflow-hidden`}    ></p>
                    <h5 className={`mt-5 ${active === items.title ? "font-bold" : ""} lg:text-sm md:text-xs `}>{items.title}</h5>

                  </div>


                </div>
              )
            })
          }

        </div>

      </div>



      <div className={`w-[90%]  mx-auto mb-4 mt-4 rounded-2xl shadow-lg  bg-white overflow-hidden ${errors.name || errors.phoneNumber || errors.email ? "lg:h-[470px] md:h-[490px]" : " lg:h-[400px] md:h-[450px]"}`}>

        {active === "Personal Details" && (
          <div>

            <span className=''>
              <h2 className=' bg-gradient-to-r from-black/80  to-gray-100  pt-5 px-5 text-white align-text-bottom '>Personal Details</h2>

            </span>
            <form className='w-[90%] mx-auto m-5'
              onSubmit={handleSubmit(onSubmit)} >
              <div className='mt-5 font-semibold'>
                <div className='flex gap-2  items-center'>
                  <FaRegUser />
                  <label htmlFor="name">Full Name *</label>
                </div>
                <input className='w-full outline-0 border-2 p-[3px] border-gray-200 mt-1.5 rounded-lg' type="text"
                  {...register("name", { required: "Name is Required" })} />
                {errors.name && <p className='text-red-500'> {errors.name.message}</p>}

              </div>
              <div className='mt-5 font-semibold'>

                <div className="flex items-center gap-2">
                  <LuPhone />

                  <label htmlFor="phone" className="flex items-center gap-3">
                    <span>Phone Number *</span>

                    <span className="flex items-center  bg-green-400 text-white text-xs px-2 py-1 rounded-lg">
                      <MdOutlineVerifiedUser className="text-xs" />
                      <span>verified</span>
                    </span>
                  </label>

                </div>
                <input type="number" name="phone" className='w-full outline-0 mt-1.5 border-2 p-[3px] border-gray-200 rounded-lg'
                  {...register("phoneNumber", {
                    required: "phone Number is required",
                    pattern: {
                      value: /^(?:\[0-9]{10}|0[0-9]{10})$/,
                      message: "invalid phone number"
                    }
                  })} />
                {errors.phoneNumber && <p className='text-red-500'> {errors.phoneNumber.message} </p>}
              </div>
              <div className='mt-5 font-semibold'>
                <div className='flex gap-2  items-center'>
                  <MdOutlineMailOutline />
                  <label htmlFor="email">Email Address *</label>
                </div>
                <input type="email" name="email" className='w-full outline-0 border-2 mt-1.5 p-[3px] border-gray-200 rounded-lg'
                  {...register("email", {
                    required: "Email is Required",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "invalid email address",
                    },
                  })}
                />
                {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
              </div>
              <div className='border-b-2 mt-7 mb-7 border-gray-300 w-full mx-auto'></div>


              <div className="flex mb-4 gap-x-3 w-full">

                <div className="flex items-center justify-center gap-x-1.5 flex-1 bg-white text-sm font-semibold px-4 py-1.5 border-2 border-gray-200 rounded-xl ">
                  <FiSave />
                  <button>Save as Draft</button>
                </div>

                <div className="flex items-center justify-center gap-x-2 flex-1 bg-gradient-to-r from-black/80  to-gray-100 px-4 py-1.5 border-2 border-gray-200 rounded-xl">
                  <button type='Submit'>Next</button>
                  <FaArrowRight />

                </div>

              </div>
            </form>
          </div>
        )}

        {
          active === "ServiceDetails" && (
            <div>
              <h1>service Details page</h1>
            </div>
          )
        }


      </div>



    </div>
  );
}

export default MyEnquiries
