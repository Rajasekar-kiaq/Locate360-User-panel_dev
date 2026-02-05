import React from "react";
import { CiHeart } from "react-icons/ci";
import { FaRegCommentAlt } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";

const ContentBlog = () => {
  return (
    <div>
      <div className=" my-5 p-5 shadow">
        <p>
          Discover the coziest dining spots perfect for the winter season with
          our curated list of top-rated restaurants.
        </p>
        <div className="mt-5">
          <p className="text-3xl font-bold">Introduction</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
            eius, vel rerum tempora dolores aspernatur. Dolore ratione
            voluptatum esse molestiae officiis animi ad? Praesentium fugit quis
            rem cupiditate, sit amet accusamus facere aliquam quia repellat
            quaerat corporis at optio, doloremque fugiat minus et incidunt.
            Facilis sint dolore necessitatibus quidem sapiente?
          </p>
        </div>

        <div>
          <p className="text-3xl font-bold">Key Points</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque,
            quod!
          </p>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
          <p>Lorem ipsum dolor sit amet.</p>
          <p>Lorem ipsum dolor sit.</p>
        </div>
        <div>
          <p className="text-3xl font-bold">Deep Dive</p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rerum
            minima commodi quas nihil excepturi, sed totam expedita in, earum
            voluptas atque! Commodi enim veritatis est sapiente dolorem. Et, a
            quos.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quos,
            reprehenderit?
          </p>
        </div>

        <div>
          <p className="text-3xl font-bold">Conclusion</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Necessitatibus molestias vero alias ea. Iure exercitationem
            voluptatum ullam distinctio unde. Id doloremque neque laboriosam
            consectetur deleniti, dolorem adipisci repudiandae asperiores.
          </p>
        </div>

        <hr className="mt-5" />
        <button className="border border-gray-300 p-2 cursor-pointer rounded-xl mx-2 mt-2">
          <CiHeart className="display : inline-block mx-1" />
          Like
        </button>
        <button className="border border-gray-300 p-2 cursor-pointer rounded-xl mx-2 mt-2">
          <FaRegCommentAlt className="display : inline-block mx-1" />
          comments
        </button>
        <button className="border border-gray-300 p-2 cursor-pointer rounded-xl mx-2 mt-2">
          <IoShareSocialOutline className="display : inline-block mx-1" />
          share
        </button>
      </div>
    </div>
  );
};

export default ContentBlog;
