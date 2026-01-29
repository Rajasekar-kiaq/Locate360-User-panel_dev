import { FaArrowTrendUp } from "react-icons/fa6";
const TrendingNow = ()=>{
    const itemnames = [
        {id:1,name:"Pizza delivery near me", navi:"/pizza"},
        {id:2,name:"Real estate agents",navi:'/realestate'},
        {id:3,name:"Emergency number",navi:'/emergencynumber'},
        {id:4,name:"Gym membership",navi:"/gymmembership"},
        {id:5,name:"Wedding venues",navi:"/wedding"},
        {id:6,name:"Pet grooming",navi:'/pet'},
        {id:7,name:"Auto repair",navi:'/autorepair'},
        {id:8,name:"Hair salon",navi:"hairsalon"},
        {id:9,name:"Dentist",navi:'/dentist'},
        {id:10,name:"Spa packages",navi:'/spa'},
        {id:11,name:"Car wash",navi:"/carwash"},
        {id:12,name:"Yoga classes",navi:'/yoga'},

    ]
    return(
        <>
        <div className="flex justify-center mt-5 font-bold text-2xl gap-2"><FaArrowTrendUp className="mt-1"/>Trending Right Now</div>
        <div className="flex flex-col justify-center">
        
        
        <div className="grid grid-cols-4 mx-3 gap-2">
            {itemnames.map((items)=>(
                
                <div key={items.id} className="rounded-3xl cursor-pointer shadow-md p-2 bg-stone-200 hover:shadow-2xl text-center">🔥{items.name}</div>
            ))}
            </div>
        
        
        </div>
        </>

    )
}
export default TrendingNow