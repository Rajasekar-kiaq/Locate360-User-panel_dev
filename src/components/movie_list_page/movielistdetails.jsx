import { FaRegStar } from "react-icons/fa";
const MovieListDetailsComp =({value})=>{
    return(
        <>
        <div className="">
            <div className="rounded-2xl shadow-sm w-full  ">
                <div className="h-50 w-full bg-no-repeat bg-cover bg-center rounded-t-2xl" style={{backgroundImage:`url(${value.image})`}}>
                    <div className="w-fit flex gap-1 bg-yellow-400 rounded-xl p-1 relative top-2 left-3 "><FaRegStar className="mt-1 w-4 h-3"/><div className="text-sm">{value.star}</div></div>
                </div>
                <div className="mt-6 px-3 font-bold text-sm">{value.name}</div>
                <div className="text-sm px-3 text-gray-500 pb-6">{value.genre}</div>
            </div>
        </div>
        </>
    )
}
export default MovieListDetailsComp;