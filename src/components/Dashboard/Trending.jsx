import { FaArrowTrendUp } from "react-icons/fa6";
import KQ_Button from "@/common/kq_components/kq_button/KQ_Button";
const TrendingNow = ()=>{
    const itemnames = [
        {id:1,name:"Pizza delivery", navi:"/pizza"},
        {id:2,name:"Emergency number",navi:'/emergencynumber'},
        {id:3,name:"Car wash",navi:"/carwash"},
        {id:4,name:"Hair salon",navi:"hairsalon"},
        {id:5,name:"Gym membership",navi:"/gymmembership",wid: "ml-4"},
        {id:6,name:"Wedding venues",navi:"/wedding"},
        {id:7,name:"Pet grooming",navi:'/pet'},
        {id:8,name:"Dentist",navi:'/dentist',wid:"mr-4"},
        {id:9,name:"Auto repair",navi:'/autorepair',wid:"ml-10"},
        {id:10,name:"Spa packages",navi:'/spa'},
        {id:11,name:"Real estate agents",navi:'/realestate'},
        {id:12,name:"Yoga classes",navi:'/yoga',wid:"mr-10"},

    ]
    return(
        <>
        <div className="flex justify-center mt-5 font-bold text-2xl gap-2"><FaArrowTrendUp className="mt-1"/>Trending Right Now</div>
        <div className="flex justify-center ">

        <div className="grid grid-cols-4 gap-2 px-3">
            {itemnames.map((items)=>(
                    <KQ_Button
                key={items.id}
                type="next"
                varient="TrendingNow"
                name={items.name}
                wid={items.wid}
                />
            ))}
            </div>    
        </div>
        </>

    )
}
export default TrendingNow