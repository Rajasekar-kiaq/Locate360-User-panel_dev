import { useNavigate } from "react-router-dom";
import KQ_Card from "@/common/kq_components/KQ_Card";

const Card = ({ cardData }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (cardData.id === cardData.id) {
      navigate(`/blog/${cardData.id}`, {
          state: {
                      id: cardData.id,
                      image: cardData.image,
                      title: cardData.title,
                      description: cardData.description,
                      author: cardData.author,
                      date: cardData.date,
                      views: cardData.views,
                    },
      });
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
      className='transition transfrom hover:scale-105'
      />

  );
}

export default Card;
