import { LuBuilding2 } from "react-icons/lu";
import { VscBellDot } from "react-icons/vsc";
import { CiLogin } from "react-icons/ci";
import { BiSolidMedal } from "react-icons/bi";
import { GiMedalSkull } from "react-icons/gi";
import {  FaRegEdit } from "react-icons/fa";
import { GoVerified } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import EditprofilePage from "@/pages/app/profile/EditProfilePage";


const HeaderDetails=()=>{
  const navigate = useNavigate();
  
  // const [Name, setName] = useState("John Doe");
  // const [Email, setEmail] = useState("johndoe@gmail.com");
  const [isGoldmember, setGoldmember] = useState(true);
  const [isVerified, setVerified] = useState(true);
  
  // const [isEditing, setisEditing] =  useState(false)
  
  const [user, setuser] = useState({
    name:"",
    email:""
})

  useEffect(()=>{
    const saved = localStorage.getItem("Profile")
    console.log("header loaded",saved)
    if (saved){
      const parsed =(JSON.parse(saved))
      if (parsed.name && parsed.email){
        setuser(parsed)
        return
      }
    } 
      const defaultuser={
        name:"John Doe",
        email:"johndoe@email.com"
      }

      localStorage.setItem("Profile",JSON.stringify(defaultuser))
      setuser(defaultuser)
    }
  ,[])





  const initials = user.name?.split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();
    return(
        <>
  
        <div className="p-2 mt-5 flex gap-3">
        <div className="rounded-full w-10 h-10  bg-linear-to-r from-gray-900 to-gray-800 flex justify-center ">
          <LuBuilding2 className="mt-2 w-5 h-5 text-white" />
        </div>
        <div className="font-bold text-2xl mt-1 text-gray-600">Locate360</div>

        <div className="absolute right-10 flex gap-4">
          <div className=" mt-3">
            <VscBellDot className="w-5 h-5 text-red-500" />
          </div>
          <button
            className="p-2 rounded-2xl shadow-md flex gap-2 cursor-pointer "
            onClick={() => navigate("/Logout")}
          >
            <CiLogin className="mt-1" />
            Logout
          </button>
        </div>
      </div>
      <div className="w-full bg-white p-3 rounded">
        <div
          className="w-full bg-linear-to-r from-black to-gray-800
      text-white rounded py-16 px-6  flex "
        >
          <div
            className="w-20 h-20 border-4 border-white rounded-full
      flex items-center justify-center text-2xl font-bold mr-4"
          >
            {initials}
          </div>

          <div className="flex flex-col relative">
            <h1 className="text-3xl font-semibold">
              Welcome back, {user.name?.toUpperCase()}
            </h1>

            <div className="text-sm text-gray-200  absolute mt-20 lg:mt-11">
              {user.email}
            </div>

            {isGoldmember && (
              <div className="flex items-center gap-3 absolute mt-25">
                <div
                  className="bg-white/20 border border-white px-2 py-1 
          rounded flex items-center"
                >
                  <BiSolidMedal size={18} />
                </div>

                <div
                  className="bg-white/20 border border-white px-3 py-1 
          rounded flex items-center gap-2 text-xs"
                >
                  <GiMedalSkull size={16} />
                  Gold Member{" "}
                </div>
              </div>
            )}
          </div>

          {isVerified && (
            <div
              className="flex items-center gap-2 rounded bg-white/20 border border-white w-fit
              px-2  mb-12 relative top-24 lg:top-1 left-0 lg:left-5 "
            >
              <span className="flex">
                <GoVerified />
              </span>
              <span className="text-xs">Verified</span>
            </div>
          )}

          {/* {!isEditing && ( */}

            <div className="flex items-center gap-4">
            <button
              className="flex items-center absolute right-10 rounded-full border border-black
              bg-gray-100 p-3 text-black gap-2 m-2 cursor:pointer"
              onClick={()=>navigate('/editprofile')}
              >
              <span>
                <FaRegEdit />
              </span>
              <span className="font-medium"> Edit Profile</span>
            </button>
          </div>
           {/* <EditprofilePage name={Name} email={Email} setname={setName} setemail={setEmail} /> */}
           {/* )} */}
{/* 
            {isEditing &&(

            )} */}
        </div>
      </div>
        </>
    )
}

export default HeaderDetails;