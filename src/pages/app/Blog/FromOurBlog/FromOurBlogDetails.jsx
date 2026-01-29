import React, { useState } from "react";
import { PiLessThanBold } from "react-icons/pi";
import { LuBuilding2 } from "react-icons/lu";
import Img2 from "@/assets/FromOurBlogDetails/restaurant.jpeg";
import { FaRegCommentAlt } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import { FaRegThumbsUp } from "react-icons/fa";
import { CiBookmarkPlus } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import HeroBlog from "@/components/Fromourblog/HeroBlog";
import ContentBlog from "@/components/Fromourblog/ContentBlog";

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
    <div>
      <div className="flex justify-between p-3">
<<<<<<< HEAD
        <div className="flex items-center">
          <button
            className="cursor-pointer bg-white hover:bg-blue-300  rounded-3xl w-10 h-10"
            onClick={() => navigate("/fromourblog")}
          >
            <PiLessThanBold className="ml-2.5 text-xl" />
          </button>
          <p className="m-1">Back</p>
=======
        <div className="flex">
         <div className=" cursor-pointer rounded-lg py-2 hover:bg-black hover:text-white"> <PiLessThanBold className=" display : inline-block" />
            <div onClick={() => navigate("/")} className=" px-2 display : inline-block ">  Back </div>
          </div>
>>>>>>> e56586234bf12aac6cf104602c127a5f306c9f5c
          <LuBuilding2 className="m-2 bg-black text-white w-6 h-6 rounded-md p-1 " />
          <p className="m-1 text-xl font-semibold">Locate360</p>
        </div>
        <div className="flex gap-1">
          <IoShareSocialOutline className="w-8 h-8 border border-gray-200 rounded-2xl p-1 m-2" />
          <CiBookmarkPlus className="w-8 h-8 border border-gray-200 rounded-2xl p-1 m-2 md:mr-10" />
        </div>
      </div>

      <HeroBlog />
      <ContentBlog />

      <div className="my-5 p-5 shadow">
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

      <div className="my-5 p-5 shadow">
        <div className="flex gap-3 my-2">
          <p className="bg-gray-300 w-10 h-10 rounded-3xl pl-4 pt-1.5">S</p>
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

      <div className="my-5 p-5 shadow">
        <p className="text-xl font-semibold my-2">Related Articles</p>
        <div className="flex gap-3 my-2">
          <div>
            <img src={Img2} alt="" className="w-16 h-16 rounded-xl" />
          </div>
          <div className="">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam,
              unde?
            </p>
            <p className="text-xs">8 min read</p>
          </div>
        </div>

        <div className="flex gap-3 my-2">
          <div>
            <img src={Img2} alt="" className="w-16 h-16 rounded-xl" />
          </div>
          <div className="">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam,
              unde?
            </p>
            <p className="text-xs">8 min read</p>
          </div>
        </div>

        <div className="flex gap-3 my-2">
          <div>
            <img src={Img2} alt="" className="w-16 h-16 rounded-xl" />
          </div>
          <div className="">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam,
              unde?
            </p>
            <p className="text-xs">8 min read</p>
          </div>
        </div>
      </div>

      <div className="my-5 p-5 shadow">
        <p className="text-2xl font-bold my-2">Categories</p>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`border border-gray-300 rounded-xl px-2 m-2 cursor-pointer ${
              activeCategory === category
                ? "bg-green-200 border-green-600"
                : "hover:bg-green-100"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FromOurBlogDetails;