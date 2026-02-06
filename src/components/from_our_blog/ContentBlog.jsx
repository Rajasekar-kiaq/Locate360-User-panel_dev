import React from "react";
import { CiHeart } from "react-icons/ci";
import { FaRegCommentAlt } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import KQ_Button from "@/common/kq_components/KQ_Button";

const ContentBlog = () => {
  return (
    <>
    <div className="px-6 max-w-7xl mx-auto my-6">
        <p className="font-normal text-gray-500 text-md ">
          Discover the coziest dining spots perfect for the winter season with
          our curated list of top-rated restaurants.
        </p>
        <div className="my-5">
          <p className="text-3xl font-bold">Introduction</p>
          <p className="font-medium text-lg text-gray-800 pt-1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
            eius, vel rerum tempora dolores aspernatur. Dolore ratione
            voluptatum esse molestiae officiis animi ad? Praesentium fugit quis
            rem cupiditate, sit amet accusamus facere aliquam quia repellat
            quaerat corporis at optio, doloremque fugiat minus et incidunt.
            Facilis sint dolore necessitatibus quidem sapiente?
          </p>
        </div>

 <div className="my-5">
          <p className="text-3xl font-bold">Key Points</p>
          <p className="font-medium text-lg text-gray-800 pt-1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
            eius, vel rerum tempora dolores aspernatur. Dolore ratione
            voluptatum esse molestiae officiis animi ad? Praesentium fugit quis
            rem cupiditate, sit amet accusamus facere aliquam quia repellat
            quaerat corporis at optio, doloremque fugiat minus et incidunt.
            Facilis sint dolore necessitatibus quidem sapiente?
          </p>
        </div>

 <div className="my-5">
          <p className="text-3xl font-bold">Deep Dive</p>
          <p className="font-medium text-lg text-gray-800 pt-1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
            eius, vel rerum tempora dolores aspernatur. Dolore ratione
            voluptatum esse molestiae officiis animi ad? Praesentium fugit quis
            rem cupiditate, sit amet accusamus facere aliquam quia repellat
            quaerat corporis at optio, doloremque fugiat minus et incidunt.
            Facilis sint dolore necessitatibus quidem sapiente?
          </p>
        </div>
         <div className="my-5">
          <p className="text-3xl font-bold">Conclusion</p>
          <p className="font-medium text-lg text-gray-800 pt-1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
            eius, vel rerum tempora dolores aspernatur. Dolore ratione
            voluptatum esse molestiae officiis animi ad? Praesentium fugit quis
            rem cupiditate, sit amet accusamus facere aliquam quia repellat
            quaerat corporis at optio, doloremque fugiat minus et incidunt.
            Facilis sint dolore necessitatibus quidem sapiente?
          </p>
        </div>

        <hr className="my-4 text-gray-400" />

        <div className="flex justify-start gap-2">
       <KQ_Button 
          type="next"
          text="Like"
          className="border border-gray-300 font-medium flex justify-center gap-1 p-2 cursor-pointer rounded-xl mx-2 mt-2 hover:bg-gray-400 transition transform"
          Icon={CiHeart}
          />

             <KQ_Button 
          type="next"
          text="Comments"
          className="border border-gray-300 font-medium flex justify-center gap-1 p-2 cursor-pointer rounded-xl mx-2 mt-2 hover:bg-gray-400 transition transform "
          Icon={FaRegCommentAlt}
          />

             <KQ_Button 
          type="next"
          text="Share"
          className="border border-gray-300 font-medium flex justify-center gap-1 p-2 cursor-pointer rounded-xl mx-2 mt-2 hover:bg-gray-400 transition transform"
          Icon={IoShareSocialOutline}
          />
        </div>
         

      </div>
    </>
  );
};

export default ContentBlog;
