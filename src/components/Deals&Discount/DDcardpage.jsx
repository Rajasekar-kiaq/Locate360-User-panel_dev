import React from "react";
// import { IoTimeOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import KQ_Card from "@/common/kq_components/kq_card/KQ_Card";

const DDCardPage = ({ items }) => {
  const navigate = useNavigate();
  const HandleCard = (id) => navigate(`/ddcard/${id}`);

  return (
    <div>
      <KQ_Card
        varient="DDCardPage"
        onClick={() => HandleCard(items.id)}
        image={items.img}
        offer={items.offer}
        title={items.mname}
        description={items.details}
        date={items.date}
        text={items.coupon}
      />
    </div>
  );
};

export default DDCardPage;
