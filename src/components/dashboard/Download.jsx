import { MdInstallMobile } from "react-icons/md";
import { AiOutlineApple } from "react-icons/ai";
import { CiMobile3 } from "react-icons/ci";
import KQ_Button from "@/common/kq_components/KQ_Button";

const Download =()=>{
     

    return(
        <>
        <div className="w-full p-4 bg-linear-to-b from-gray-700 to-gray-400">
            <div className="flex flex-col justify-center items-center gap-3 p-2">
                <KQ_Button
                type="next"
                text='Mobile App'
                Icon={MdInstallMobile}
                className="p-2 cursor-pointer rounded border text-white border-gray-400 bg-slate-600 flex gap-2"
                />
                <div className="font-bold text-2xl text-white">Take Locate360 Everywhere</div>
                <div className="text-sm text-gray-200">Download our mobile app for instant access to local businesses on the go</div>

                <div className="flex gap-4">


                <div className="mt-4 rounded-2xl bg-white p-2 w-fit flex gap-2 cursor-pointer font-medium hover:scale-110 hover:bg-black hover:text-white"><AiOutlineApple className="w-5 h-5 mt-0.5 hover:scale-140 hover:text-red-500"/><div className="">Download on AppStore</div></div>
                <div className="mt-4 rounded-2xl bg-white p-2 w-fit flex gap-2 cursor-pointer font-medium hover:scale-110 hover:bg-black hover:text-white"><CiMobile3 className="w-5 h-5 mt-0.5 hover:scale-140 hover:text-blue-500"/><div>Download on PlayStore</div></div>
                </div>

            </div>
        </div>
        </>

    )
}
export default Download;