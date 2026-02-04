import { useNavigate } from "react-router-dom";
import { IoEyeOutline } from "react-icons/io5";
import KQ_Card from "@/common/kq_components/kq_card/KQ_Card";

const Card = ({ cardData }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (cardData.id === 1) {
      navigate(`/blog/${cardData.id}`);
    }
  };

  return (
      <KQ_Card
      varient="FromOurBlog"
      image={cardData.image}
      onClick={handleClick}
      title={cardData.title}
      description={cardData.description}
      author={cardData.author}
      date={cardData.date}
      views={cardData.views}
      />

  );
}

export default Card;
