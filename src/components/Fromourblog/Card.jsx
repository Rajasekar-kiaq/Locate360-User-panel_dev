import { useNavigate } from "react-router-dom";
import { IoEyeOutline } from "react-icons/io5";

const Card = ({ cardData }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (cardData.id === 1) {
      navigate(`/blog/${cardData.id}`);
    }
  };

  return (
    <div className="rounded-xl shadow-xl cursor-pointer">
      <img
        src={cardData.image}
        className="rounded-t-xl w-full"
        onClick={handleClick}
      />

      <p className="text-2xl font-bold p-2">{cardData.title}</p>

      <p className="text-gray-500 px-2 py-1 text-sm">{cardData.description}</p>

      <div className="flex justify-between text-gray-500 p-2">
        <p className="text-sm">
          {cardData.author} · {cardData.date}
        </p>

        <p className="text-sm flex items-center">
          <IoEyeOutline className="mx-1" />
          {cardData.views}
        </p>
      </div>
    </div>
  );
}

export default Card;
