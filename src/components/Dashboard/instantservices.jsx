import { BsStars } from "react-icons/bs";
import { LuZap } from "react-icons/lu";
import Img from "@/assets/Images/img2.jpg"
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineTravelExplore } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import KQ_Card from "@/common/kq_components/kq_card/KQ_Card";



const InstantServices =()=>{
  const navigate = useNavigate()
    const instantdetails=[
        {id:1,img:Img,bgcolor:"from-orange-500/80 ", bg1:"bg-orange-100",txtcolor:"text-orange-600",navi:"/billtravelbooking", icon:  <LuZap className="text-orange-500" size={32} />, name:"Bills & Recharge",msg:"Pay mobile, electricity, DTH, water, gas bills & insurance instantly",no:"6 Services"},
        {id:2,img:Img,bgcolor:"from-blue-500/80",bg1:"bg-blue-100",txtcolor:"text-blue-600",navi:"/billtravelbooking",icon:  <MdOutlineTravelExplore className="text-blue-500" size={32} />, name:"Travel Bookings ",msg:"Book flights,buses & trains instantly with best prices",no:"3 modes"},
        {id:3,img:Img,bgcolor:"from-green-500/80",bg1:"bg-green-100",txtcolor:"text-green-600",navi:"/placesoverview",icon:  <IoLocationOutline  className="text-green-500" size={32} />, name:"Explore Places",msg:"Discover top tourist destinations & plan your perfect trip",no:"6+ places"},

    
    ]
    return(
        <div className="px-6">
        <div className="flex flex-col gap-3 justify-center items-center mt-10">
            <div className="w-fit rounded-xl bg-orange-500 flex gap-2 text-white p-1"><BsStars className="mt-1"/>New Services</div>
            <div className="text-2xl font-bold">Instant Services at Your Fingertips</div>
            <div className=" text-gray-500">Pay bills, book tickets, and explore amazing places- all in one place</div>

        </div>
        <div className="grid  grid-cols-1 md:grid-cols-2 items-center lg:grid-cols-3 gap-6 mt-10  ">

        {instantdetails.map((items)=>(
          
          <div key={items.id}>
          <KQ_Card
          varient="InstantServices"
          image={items.img}
          bgcolor={items.bgcolor}
          bg1={items.bg1}
          onClick={() => navigate(items.navi)}
          txtcolor={items.txtcolor}
          title={items.name}
          description={items.msg}
          text={items.no}
          icon={items.icon}
          />

      </div>
    ))}
      </div>
        </div>

    )
}
export default InstantServices;