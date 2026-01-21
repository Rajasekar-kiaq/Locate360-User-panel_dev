import { useNavigate } from "react-router-dom";

const AllCategoryComp=({value})=>{
    const Icon = value.icon
    const navigate = useNavigate()
   
    return(
        <>
        

            <div className="flex rounded-xl bg-white shadow-sm gap-4 cursor-pointer" onClick={()=>navigate(value.navi)}>
                <div className="flex items-center pl-4 ">
                <div className={`p-2 h-10 w-full rounded-xl ${value.iconBg} `}>  
                    {Icon && <Icon className="h-6 w-6"/>}
                </div>
                </div>
                <div className="flex flex-col">

                <div className="font-bold">{value.name}</div>
                <div>{value.no}</div>
                <div>business</div>
                </div>
            </div>
       
        
        </>
    )
}
export default AllCategoryComp;