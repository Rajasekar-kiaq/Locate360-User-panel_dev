import React, { useState } from "react";
import { PiLessThanBold } from "react-icons/pi";
import { LuBuilding2 } from "react-icons/lu";
import Img2 from "@/assets/from_our_blog_details/restaurant.jpeg";
import { FaRegCommentAlt } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import { FaRegThumbsUp } from "react-icons/fa";
import { CiBookmarkPlus } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import HeroBlog from "@/components/from_our_blog/HeroBlog";
import ContentBlog from "@/components/from_our_blog/ContentBlog";
import KQ_Button from "@/common/kq_components/KQ_Button";
import { routePath } from "@/routes/routePath";


const FromOurBlogDetails = () => {



  const categories = [
    "Travel",
    "Food",
    "Lifestyle",
    "Business",
    "Technology",
    "Health",
  ];


  
  const [activeCategory, setActiveCategory] = useState("");
  const navigate = useNavigate();

  const comments = [
    {
      id: 1,
      name: "Sarah Johnson",
      time: "2 days ago",
      text: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt, nemo.",
      likes: 12,
    },
    {
      id: 2,
      name: "Alex Brown",
      time: "1 day ago",
      text: "Very helpful article. Thanks for sharing!",
      likes: 8,
    },
    {
      id: 3,
      name: "Emily Davis",
      time: "5 day ago",
      text: "Excellent write-up! Shared this with my team",
      likes: 15,
    },
  ];

  return (
     <>
      <div className="flex justify-between my-3 px-6 max-w-7xl mx-auto">
          <KQ_Button 
          type="back"
          className="flex cursor-pointer rounded-xl gap-1 py-1 px-2 my-auto font-medium border border-gray-400 hover:bg-gray-400 transition transform"
          Icon={PiLessThanBold}
          onClick={() => navigate(`${routePath.app.dashboard}`)}
          text="Back"
          />
        <div className="flex gap-1">
          <KQ_Button 
          type="next"
          className="w-8 h-8 border border-gray-400 rounded-2xl px-2 m-2 cursor-pointer hover:bg-gray-400 transition transform"
          Icon={IoShareSocialOutline}
          />
           <KQ_Button 
          type="next"
          className="w-8 h-8 border border-gray-400 rounded-2xl px-2 m-2 cursor-pointer hover:bg-gray-400 transition transform"
          Icon={CiBookmarkPlus}
          />
        </div>
      </div>

      <HeroBlog />
      <ContentBlog />

      <div className="px-6 max-w-7xl mx-auto">
        <p className="text-2xl font-bold">Comments </p>

        <input
          type="text"
          className="border border-gray-300 block w-full h-10 rounded-xl px-3 mt-2"
          placeholder="Write a comment"
        />

        <button className="my-3 bg-black text-white p-2 rounded-xl cursor-pointer">
          <FaRegCommentAlt className="inline-block mx-1 " />
          Post comment
        </button>

        {comments.map((comment) => (
          <div key={comment.id}>
            <div className="bg-gray-100 rounded-xl p-2">
              <div className="flex justify-between">
                <p className="font-semibold">{comment.name}</p>
                <p className="text-sm">{comment.time}</p>
              </div>
              <p>{comment.text}</p>
            </div>

            <p className="mb-3">
              <FaRegThumbsUp className="inline-block mx-2" />
              {comment.likes}
              <button className="mx-2 font-bold cursor-pointer">Reply</button>
            </p>
          </div>
        ))}
      </div>

      <div className="px-6 max-w-7xl mx-auto py-3">
        <div className="flex gap-3 my-2">
          <p className="bg-gray-300 w-10 h-10 font-medium text-lg rounded-3xl pl-4 pt-1.5">S</p>
          <p className="text-xl font-semibold pt-1.5">Sarah Johnson</p>
        </div>
        <p className="text-sm my-2">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nostrum,
          natus?
        </p>
        <button className="bg-black w-full text-white rounded-3xl p-1 my-2 cursor-pointer">
          Follow
        </button>
      </div>

      <div className="px-6 max-w-7xl mx-auto">
        <p className="text-xl font-semibold my-2">Related Articles</p>
        <div className="flex gap-3 mt-4">
          <div>
            <img src={Img2} alt="" className="w-20 h-16 rounded-xl" />
          </div>
          <div className="">
            <p className="font-medium text-md text-gray-800">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam,
              unde?
            </p>
            <p className="text-xs font-normal text-gray-700">8 min read</p>
          </div>
        </div>

        <div className="flex gap-3 my-4">
          <div>
            <img src={Img2} alt="" className="w-20 h-16 rounded-xl" />
          </div>
          <div className="">
            <p className="font-medium text-md text-gray-800">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam,
              unde?
            </p>
            <p className="text-xs font-normal text-gray-700">8 min read</p>
          </div>
        </div>

           <div className="flex gap-3 my-4">
          <div>
            <img src={Img2} alt="" className="w-20 h-16 rounded-xl" />
          </div>
          <div className="">
            <p className="font-medium text-md text-gray-800">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam,
              unde?
            </p>
            <p className="text-xs font-normal text-gray-700">8 min read</p>
          </div>
        </div>
      </div>

      <div className="px-6 max-w-7xl mx-auto my-6 ">
        <p className="text-2xl font-bold">Categories</p>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`border border-gray-400 rounded-xl font-medium px-2 cursor-pointer mx-1 my-3 ${
              activeCategory === category
                ? "bg-gray-400 border-gray-600"
                : "hover:bg-gray-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
  
   </>
  );
};

export default FromOurBlogDetails;