import Img1 from "@/assets/from_our_blog/restaurant.jpeg";
import Img2 from "@/assets/from_our_blog/home_renovation.jpg"
import Img3 from "@/assets/from_our_blog/spa.jpg"
import { IoBookOutline } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa";
import KQ_Button from "@/common/kq_components/KQ_Button";
import { useNavigate } from "react-router-dom";
import Card from "@/components/from_our_blog/Card";

const FromOurBlog = () => {
  const navigate = useNavigate();

  const cardsData = [
    {
      id: 1,
      image: Img1,
      title: "Top 10 Restaurants You Must Try This Winter",
      description:
        "Discover the coziest dining spots perfect for the winter season with our curated list of top-rated restaurants.",
      author: "Sarah Johnson",
      date: "Dec 15, 2024",
      views: 1234,
    }, 
    {
      id: 2,
      image: Img2,
      title: "Complete Guide to Home Renovation in 2024",
      description:
        "Everything you need to know about planning and executing your dream home renovation project.",
      author: "Mike Anderson",
      date: "Dec 12, 2024",
      views: 2156,
    },
    {
      id: 3,
      image: Img3,
      title: "Best Spa Treatments for Stress Relief",
      description:
        "Unwind and rejuvenate with these top spa treatments recommended by wellness experts and many more.",
      author: "Emily Chen",
      date: "Dec 10, 2024",
      views: 1876,
    },
  ];

  return (
    <div className="py-10">
      <div className="flex justify-between items-center">
        <div>
          <button className="bg-blue-200 text-blue-700 font-semibold px-3 py-1 rounded-md">
            <IoBookOutline className="inline-block mr-2" />
            Latest Articles
          </button>

          <p className="text-3xl font-bold mt-1">From Our Blog</p>
          <p className="text-gray-500 mt-1">
            Tips, guides, and insights for better living
          </p>
        </div>

        <KQ_Button
          Icon={FaArrowRight}
          className="border-1 border-gray-3x00 p-1 px-2 rounded-lg my-auto cursor-pointer hover:bg-gray-200 transition transform duration-300 font-medium mr-4 flex gap-2"
          text="Read more"
          type="next"
          onClick={() => navigate("/comingsoon")}
        />
      </div>

      <div className="grid grid-cols-3 gap-6 py-6">
        {cardsData.map((card) => (
          <Card key={card.id} cardData={card} />
        ))}
      </div>
    </div>
  );
};

export default FromOurBlog;
