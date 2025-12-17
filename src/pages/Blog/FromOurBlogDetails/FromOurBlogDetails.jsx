import React from 'react';
import { PiLessThanBold } from 'react-icons/pi';
import { LuBuilding2 } from 'react-icons/lu';
import Img2 from '@/assets/FromOurBlogDetails/restaurant.jpeg';
import { CiCalendarDate } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";
import { FaRegCommentAlt } from "react-icons/fa";
import { CiHeart } from 'react-icons/ci';
import { IoShareSocialOutline } from "react-icons/io5";
import { FaRegThumbsUp } from "react-icons/fa";
import { CiBookmarkPlus } from "react-icons/ci";
import { useNavigate } from 'react-router-dom';

const FromOurBlogDetails = () => {

  const navigate = useNavigate();

  return (
    <div>
      <div className='flex justify-between p-3'>
          <div className='flex'>
              <button className='cursor-pointer bg-white hover:bg-blue-300  rounded-3xl w-10 h-10' onClick={()=>navigate("/fromourblog")}><PiLessThanBold className='ml-2.5' /></button><p className='m-1'>Back</p> 
              <LuBuilding2 className='m-2 bg-black text-white w-6 h-6 rounded-md p-1 ' /><p className='m-1 text-xl font-semibold'>LocalFind</p>
          </div>
          <div className='flex gap-1'>
                <IoShareSocialOutline className='w-8 h-8 border border-gray-200 rounded-2xl p-1 m-2'/>
                <CiBookmarkPlus className='w-8 h-8 border border-gray-200 rounded-2xl p-1 m-2 md:mr-10' />
              </div>
          </div>

        <div className='lg:h-100 md:h-50' style={{backgroundImage:`url(${Img2})`}}>
          <div className='lg:p-10 md:p-10 p-5 lg:pt-70 md:pt-20'>
            <p className='text-3xl font-bold py-4'>Top 10 Restaurants You Must Try This Winter</p>
            <div className='flex gap-2'>
            <p className='bg-gray-300 w-8 h-8 rounded-3xl pl-3 pt-0.5'>S</p>
            <p className='text-md'>Sarah Johnson </p>
            <CiCalendarDate className='mt-1' />
            <p>Dec 15,2024</p>
            <IoMdTime className='mt-1' />
            <p>5min read</p>
            </div>
          </div>           
        </div>

        <div className=' my-5 p-5 shadow-2xl rounded-xl'>
          <p>Discover the coziest dining spots perfect for the winter season with our curated list of top-rated restaurants.</p>
          <div className='mt-5'>
            <p className='text-3xl font-bold'>Introduction</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate eius, vel rerum tempora dolores aspernatur. Dolore ratione voluptatum esse molestiae officiis animi ad? Praesentium fugit quis rem cupiditate, sit amet accusamus facere aliquam quia repellat quaerat corporis at optio, doloremque fugiat minus et incidunt. Facilis sint dolore necessitatibus quidem sapiente?</p>
          </div>

          <div>
            <p className='text-3xl font-bold'>Key Points</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, quod!</p>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
            <p>Lorem ipsum dolor sit amet.</p>
            <p>Lorem ipsum dolor sit.</p>
          </div>
          <div>
            <p className='text-3xl font-bold'>Deep Dive</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum minima commodi quas nihil excepturi, sed totam expedita in, earum voluptas atque! Commodi enim veritatis est sapiente dolorem. Et, a quos.</p>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quos, reprehenderit?</p>
          </div>

          <div>
            <p className='text-3xl font-bold'>Conclusion</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus molestias vero alias ea. Iure exercitationem voluptatum ullam distinctio unde. Id doloremque neque laboriosam consectetur deleniti, dolorem adipisci repudiandae asperiores.</p>
          </div>

          <hr className='mt-5' />
          <button className='border border-gray-300 p-2 rounded-xl mx-2 mt-2'><CiHeart className='display : inline-block mx-1' />Like</button>
          <button className='border border-gray-300 p-2 rounded-xl mx-2 mt-2'><FaRegCommentAlt className='display : inline-block mx-1' />comments</button>
          <button className='border border-gray-300 p-2 rounded-xl mx-2 mt-2'><IoShareSocialOutline className='display : inline-block mx-1' />share</button>
        </div>

        <div className='my-5 p-5 shadow-2xl rounded-xl'>
          <p className='text-2xl font-bold'>Comments </p>
          <input type="text" className='border border-gray-300 block w-full h-10 rounded-xl' placeholder='write a comment' />
          <button className='my-3 bg-black text-white p-2 rounded-xl'><FaRegCommentAlt className='display : inline-block mx-1' />Post comment</button>

          <div className=' bg-gray-100 rounded-xl p-2'>
            <div className='flex justify-between'>
              <p>Sarah Johnson</p>
              <p>2 days ago</p>
            </div>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt, nemo.\</p>
          </div>
          <p className='mb-3'><FaRegThumbsUp className='display : inline-block mx-2' />12 <button className='mx-2'>reply</button> </p>
          

          <div className=' bg-gray-100 rounded-xl p-2'>
            <div className='flex justify-between'>
              <p>Sarah Johnson</p>
              <p>2 days ago</p>
            </div>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt, nemo.\</p>
          </div>
          <p className='mb-3'><FaRegThumbsUp className='display : inline-block mx-2' />12 <button className='mx-2'>reply</button> </p>

          <div className=' bg-gray-100 rounded-xl p-2'>
            <div className='flex justify-between'>
              <p>Sarah Johnson</p>
              <p>2 days ago</p>
            </div>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt, nemo.\</p>
          </div>
          <p className='mb-3'><FaRegThumbsUp className='display : inline-block mx-2' />12 <button className='mx-2'>reply</button> </p>

        </div>

        <div className='my-5 p-5 shadow-2xl rounded-xl '>
          <div className='flex gap-3 my-2'>
            <p className='bg-gray-300 w-10 h-10 rounded-3xl pl-4 pt-1.5'>S</p>
            <p className='text-xl font-semibold pt-1.5'>Sarah Johnson</p>
          </div>
          <p className='text-sm my-2'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nostrum, natus?</p>
          <button className='bg-black w-full text-white rounded-3xl p-1 my-2'>Follow</button>

        </div>

        <div className='my-5 p-5 shadow-2xl rounded-xl'>
          <p className='text-xl font-semibold my-2'>Related Articles</p>
          <div className='flex gap-3 my-2'>
            <div>
            <img src={Img2} alt="" className='w-16 h-16 rounded-xl' />
            </div>
            <div className=''>
              <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam, unde?</p>
              <p className='text-xs'>8 min read</p>
            </div>
          </div>

          <div className='flex gap-3 my-2'>
            <div>
            <img src={Img2} alt="" className='w-16 h-16 rounded-xl' />
            </div>
            <div className=''>
              <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam, unde?</p>
              <p className='text-xs'>8 min read</p>
            </div>
          </div>

          <div className='flex gap-3 my-2'>
            <div>
            <img src={Img2} alt="" className='w-16 h-16 rounded-xl' />
            </div>
            <div className=''>
              <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam, unde?</p>
              <p className='text-xs'>8 min read</p>
            </div>
          </div>
        </div>

        <div className='md:mx-8 mx-2 my-5 p-5 shadow-2xl rounded-xl'>
          <p className='text-2xl font-bold my-2'>Categories</p>
          <button className='border border-gray-300 rounded-xl px-2 m-2 hover:bg-green-100'>Travel</button>
          <button className='border border-gray-300 rounded-xl px-2 m-2'>Food</button>
          <button className='border border-gray-300 rounded-xl px-2 m-2'>Lifestyle</button>
          <button className='border border-gray-300 rounded-xl px-2 m-2'>Business</button>
          <button className='border border-gray-300 rounded-xl px-2 m-2'>Technology</button>
          <button className='border border-gray-300 rounded-xl px-2 m-2'>Health</button>

        </div>
    </div>
  )
}

export default FromOurBlogDetails