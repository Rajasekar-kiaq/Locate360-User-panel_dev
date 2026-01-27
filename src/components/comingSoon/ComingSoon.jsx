import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import pizza from "@/assets/coming/coming.png"
const ComingSoon = () => {
    return (
        <div>
            <div >


                <div className='min-h-screen  bg-cover w-full flex items-center justify-center '
                    style={{ background: `url(${pizza})` }}>


                    <div className='  text-center  '>
                        <h1 className=' text-5xl font-bold tracking-widest'>
                            COMING  <span className='block ml-3'>SOON
                            </span>
                        </h1>
                        <p className='mt-4 text-gray-600  font-bold'>
                            We Will be  Celebrating the Launch of <span className='block ml-3'>our new site very soon! </span>
                        </p>

                        <button>
                            <div className='mt-5 bg-green-600 text-white px-4 py-2 rounded shadow-lg hover:bg-green-950'>
                                Click Me
                            </div>
                        </button>
                    </div>






                </div>
                <div className=' flex items-center justify-center '>
                    <p className='font-bold '>
                        @ Fill Up "Coming Soon" Kindly Intersted With Values
                    </p>
                </div>

                <div className=' mt-3 gap-4 flex items-center justify-center '>
                    <a href="https://www.facebook.com/" className='text-blue-600 hover:text-blue-950'><FaFacebook size={25} /></a>
                    <a href="https://x.com/?lang=en-in" className='hover:text-gray-300'> <FaTwitter size={25} /></a>
                    <a href="https://www.youtube.com" className='text-red-600 hover:text-red-950'><FaYoutube size={25} /></a>
                </div>

            </div>

        </div>
    )
}

export default ComingSoon
