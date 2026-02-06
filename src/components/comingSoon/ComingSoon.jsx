import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import pizza from "@/assets/coming/coming.png"
import coming from "@/assets/coming/under3.png"
import { useNavigate } from 'react-router-dom';
const ComingSoon = () => {
    const navigate = useNavigate();
    return (
        <div className='md:w-254 md:pr-40 lg:w-286 ' style={{ background: `url(${coming})`, backgroundPosition:"right",backgroundRepeat:'no-repeat'}}>



            <div className=' w-full flex items-center  '
            >


                <div className='  text-center lg:pl-38 pt-30 md:pl-10 '>
                    <h1 className=' text-5xl font-bold Oswald '>
                        Under  <span className='block ml-3 animate-bounce'>Construction
                        </span>
                    </h1>
                    <p className='mt-5 text-gray-600  md:text-black font-bold '>
                       <span className='animate-rise '>Will reveal something exciting</span>   <span className='block ml-3'>on this page soon !! </span>
                    </p>

                    <button>
                        <div   onClick ={() => navigate("/")} className='animate-wiggle mt-7 bg-violet-800 text-white px-6 py-2 rounded-t-4xl shadow-lg hover:bg-violet-950'>
                            Back
                        </div>
                    </button>
                </div>





            </div>



            <div className='flex flex-col pb-10 mt-10 lg:pl-80'>

            <div className=' flex items-center justify-center text-center'>
                <p className='font-bold '>
                     Meanwhile Kindly follow us on 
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
