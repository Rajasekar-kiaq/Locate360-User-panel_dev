import { MdInstallMobile } from "react-icons/md";
import { AiOutlineApple } from "react-icons/ai";
import { CiMobile3 } from "react-icons/ci";
import KQ_Button from "@/common/kq_components/kq_button/KQ_Button";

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
                <div className="text-sm text-gray-300">Download our mobile app for instant access to local businesses on the go</div>

                <div className="flex gap-4">

                <KQ_Button
                type="next"
                text="Download on AppStore"
                Icon={AiOutlineApple}
                className="mt-4 rounded-2xl bg-white p-2 w-fit flex gap-2 cursor-pointer font-medium"
                />
                <KQ_Button 
                type="next"
                text="Download on PlayStore"
                Icon={CiMobile3}
                className="mt-4 rounded-2xl bg-white p-2 w-fit flex gap-2 cursor-pointer font-medium"
                />
                </div>

            </div>
        </div>
        </>

    )
}
export default Download;