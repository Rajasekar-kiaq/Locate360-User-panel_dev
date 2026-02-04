import { useNavigate } from "react-router-dom";

const CategoryComp=({value})=>{
    const navigate = useNavigate()
    const Icon = value.icon
    return(
        <>
        <div className="w-full rounded-2xl  shadow-sm bg-white cursor-pointer" onClick={()=>navigate(value.navi)}>
            
                <div className="h-40 w-full bg-no-repeat bg-cover bg-center rounded-t-2xl relative" style={{backgroundImage:`url(${value.img})`}}>
                    <div className="flex justify-center items-center  rounded-t-2xl absolute inset-0 bg-black/60">

                    <div className="rounded-xl p-3 w-fit bg-stone-50 bg-blend-lighten opacity-100">
                        {Icon && <Icon className="h-6 w-6  font-bold shadow-2xl"/>}
                    </div>
                    </div>
                </div>
                <div  className="flex flex-col items-center pb-6 pt-6">

                <div className="font-bold text-2xl">{value.name}</div>
                <div className="text-gray-500 text-sm">{value.no}</div>
                <div className="text-gray-500 text-sm">listings</div>
                </div>
            </div>

        </>
    )
}
export default CategoryComp;