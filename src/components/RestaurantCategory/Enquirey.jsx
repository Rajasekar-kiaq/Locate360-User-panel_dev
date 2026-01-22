import React, { useState } from 'react'
import { FaArrowTrendUp } from "react-icons/fa6";
import { CiFileOn } from "react-icons/ci";
import { CiCalendarDate } from "react-icons/ci";
import { IoLocation } from "react-icons/io5";
import { IoMdTime } from "react-icons/io";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { IoStarSharp } from "react-icons/io5";



const Enquirey3 = () => {
  const [active, setActive] = useState("Timeline View")
  const data = [{
    icon: <MdOutlineVerifiedUser />,
    title: "Enquiry Submitted",
    desc: "enquiry has been received",
    bgclr: "bg-green-500"
  },

  {
    icon: <MdOutlineVerifiedUser />,
    title: "Under Review",
    desc: "Add a reviewing request",
    bgclr: "bg-green-500"
  },
  {
    icon: <MdOutlineVerifiedUser />,
    title: "Verified",
    desc: "your details have been verified",
    bgclr: "bg-green-500"
  },
  {
    icon: <MdOutlineVerifiedUser />,
    title: "Vendor Assighned",
    desc: "need you with vendors ",
    bgclr: "bg-green-500"
  },
  {
    icon: <MdOutlineVerifiedUser />,
    title: "quotes Recaled",
    desc: "Add have been the quotes",
    bgclr: "bg-green-500"
  },
  {
    icon: <MdOutlineVerifiedUser />,
    title: "In Progress",
    desc: "connected with the vendors",
    bgclr: "bg-green-500"
  }, {
    icon: <MdOutlineVerifiedUser />,
    title: "Service Hired",
    desc: "Add a reviewing request",
    bgclr: "bg-green-500"
  }, {
    icon: <IoStarSharp />,
    title: "Completed",
    desc: "service completed successfully",
    bgclr: "bg-blue-500"
  }]

  const datas = [{
    title: 'Total Vendors',
    Number: 1,
    icon: <CiFileOn />,
    textclr: "text-blue-700",
    Numberclr: 'text-blue-800',
    bgclr: "bg-blue-400",
    textclr1: "text-white"
  },
  {
    title: 'Total Vendors',
    Number: 1,
    icon: <MdOutlineVerifiedUser />,
    textclr: "text-green-700",
    Numberclr: 'text-green-800',
    bgclr: "bg-green-400",
    textclr1: "text-white"
  },
  {

    title: 'Total Vendors',
    Number: 4.5,
    icon: <IoStarSharp />,
    textclr: "text-purple-700",
    Numberclr: 'text-purple-800',
    bgclr: "bg-purple-400",
    textclr1: "text-white"
  }]
  return (
    <div className="max-w-md rounded-2xl shadow-lg bg-white overflow-hidden   ">

      <div className='w-[90%] mx-auto overflow-hidden  '>
        <div >
          <div className='flex items-center gap-2'>
            <span className='flex items-center justify-center w-10 h-10 rounded-2xl bg-blue-700 text-white'><FaArrowTrendUp /></span>
            <h2 className='font-bold'>Enquiry #3</h2>
          </div>
          <p className='mt-2'>Track Your enquiry Status and Vendor response</p>

          <div className='bg-gray-white p-2 rounded-xl shadow-lg '>
            <div className='flex items-center gap-1'>
              <span className='text-2xl'><CiFileOn /></span>
              <h3 className='font-bold'>The Grand Palace Restaurant</h3>
              <p className='bg-green-300 rounded-2xl inline-block p-1 text-green-900'>completed</p>
            </div>
            <div className='flex items-center gap-1 text-gray-700'>
              <span className='text-xl'><CiCalendarDate /></span>
              <p>20/11/2025</p>
              <span><IoLocation /></span>
              <p>Downtown</p>
              <span className='text-xl'>$</span>
              <p>₹3000-₹5000</p>
            </div>
            <div className='flex items-center gap-2'>
              <span className='text-xl'><CiFileOn /></span>
              <p className='font-xl'>Requirements</p>
            </div>
            <div className='ml-4 font-bold'>
              <p>Anniversary dinner reservation for 2</p>
            </div>
          </div>

          <div className='flex items-center justify-between mt-3 bg-gray-300 p-2 mb-1 rounded-2xl'>
            <button className={`flex items-center gap-2 ${active === "Timeline View" ? "bg-white p-1 text-black rounded-2xl " : ""}`}
              onClick={() => setActive("Timeline View")}>
              <span><IoMdTime /></span>
              <h3>Timeline View</h3>
            </button>
            <button className={`flex items-center gap-2 ${active === "Vendor Responses" ? "bg-white p-1 text-black rounded-2xl " : ""}`}
              onClick={() => setActive("Vendor Responses")}>
              <span><CiFileOn /></span>
              <h3>Vendor Responses</h3>
            </button>
          </div>

          {/* changes */}
          <div>
            {
              active === "Timeline View" && (
                <div>
                  <div className='flex items-center ml-70 w-[30%]  gap-2 p-2  bg-gray-300 border border-blue-400 text-blue-600 rounded-2xl '>
                    <span>
                      <IoStarSharp />
                    </span>
                    <p className=' '>Low</p>

                  </div>
                  <div className='bg-gray-white shadow-lg grid grid-cols-4 gap-2 p-2'>
                    {
                      data.map((items, index) => (
                        <div key={index}>
                          <div className=''>

                            <span className={` ${items.bgclr} w-10 h-10  flex items-center justify-center rounded-2xl  text-white text-2xl`}>
                              {items.icon}
                            </span>
                            <h2 className='font-bold'>{items.title}</h2>
                            <p>{items.desc}</p>
                          </div>
                        </div>

                      ))
                    }
                  </div>

                  <div className='bg-white-gray shadow-lg mb-1'>

                    <div className='flex items-center gap-2 mt-2'>
                      <span className='text-xl'><IoMdTime /></span>
                      <h2 className='font-bold'>Detailed Timeline</h2>
                    </div>

                    <div className='flex items-center mt-3 gap-3'>
                      <div>
                        <span className='w-10 h-10 flex items-center justify-center bg-gray-300 rounded-full text-blue-500'><FaArrowTrendUp /></span>
                      </div>
                      <div >
                        <h2 className='font-bold'>Enquirey Submitted</h2>
                        <span>2025-11-20 10.00pm</span>
                      </div>


                    </div>

                    <div className='flex items-center mt-3 gap-3'>
                      <div>
                        <span className='w-10 h-10 flex items-center justify-center bg-gray-300 rounded-full text-green-500'><MdOutlineVerifiedUser /></span>
                      </div>
                      <div >
                        <h2 className='font-bold'>Auto verified (existing users)</h2>
                        <span>2025-11-20 10.00pm</span>
                      </div>


                    </div>

                  </div>
                </div>
              )
            }


            {active === 'Vendor Responses' && (

              <div>
                <div className='flex items-center justify-between mt-3'>

                  {
                    datas.map((items, index) => (
                      <div key={index}>

                        <div className='bg-blue-200 rounded-2xl p-3 gap-2 flex items-center justify-center w-[90%] mx-auto ' >
                          <div className=' '>
                            <p className={`${items.textclr}`} >{items.title}</p>
                            <span className={`${items.Numberclr} font-bold text-xl`}> {items.Number} </span>
                          </div>
                          <div>
                            <span className={`${items.textclr1}  w-10 h-10 flex items-center justify-center rounded-full ${items.bgclr}`}>{items.icon}</span>
                          </div>

                        </div>

                      </div>

                    ))
                  }
                </div>

                <div className='bg-gradient-to-r from-black/70  to-gray-200 mt-4 rounded-2xl mb-2'>
                  <div className='p-3 flex items-center justify-between'>
                    <div>
                      <h2 className='text-white font-bold text-2xl'>The Grand Palace Restuarant</h2>
                    </div>
                    <div className='flex items-center p-1 rounded-2xl gap-2 bg-green-400 text-white'>
                      <span><MdOutlineVerifiedUser /></span>
                      <p>Recomended</p>
                    </div>
                  </div>
                  <div className='p-2 flex items-center gap-2 text-white ml-10 -mt-5 '>
                    <p>2+years</p>
                    <span><FaArrowTrendUp /></span>
                    <p>project reviews</p>
                  </div>

                  <div className='bg-gradient-to-r from-black/60 to-white mt-3 rounded-2xl w-[90%] mx-auto p-1'>
                    <div className='flex items-center justify-between text-white mt-2 p-2'>
                      <p>Quoted price</p>
                      <p>Response has 3 times</p>
                    </div>
                    <div className=' text-2xl font-bold text-white ml-3 gap-2'>
                      <p>
                        ₹4200 for 2
                      </p>
                      <p>
                        (includes of special)
                      </p>
                    </div>


                  </div>
                </div>

              </div>


            )}


          </div>

        </div>
      </div>


    </div>
  )
}

export default Enquirey3