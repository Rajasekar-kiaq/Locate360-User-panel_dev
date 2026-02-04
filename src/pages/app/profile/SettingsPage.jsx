import { FaHeart, FaRegStar, FaRegHeart } from "react-icons/fa";
import { MdOutlineCalendarToday, MdOutlineLoyalty } from "react-icons/md";
import { FiUser } from "react-icons/fi";
import { FaRegEdit } from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoShieldOutline } from "react-icons/io5";
import { MdOutlineContactSupport } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const SettingsProfile = () => {
  const navigate = useNavigate();
  // const [Name, setName] = useState("John Doe");
  // const [Email, setEmail] = useState("johndoe@gmail.com");
  const [Prime, setPrime] = useState(true);

    const settingsdetails1 =[
      {id:1,name:"Change Password",navi:"/changepassword"},
      {id:2,name:"Two-Factor Authentification",navi:"/twofactorauth"},
      {id:3,name:"Privacy Settings",navi:"/privacysettings"},

    ]

    const settingsdetails2 =[
      {id:1,name:"Help Center",navi:"/helpcenter",textcol:"text-black"},
      {id:2,name:"Contact Support",navi:"/contactsupport",textcol:"text-black"},
      {id:3,name:"Delete Account",navi:"/deleteaccount", textcol:"text-red-500"},

    ]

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

  return (
    <>


      <div className="text-3xl font-bold pl-5 mt-5">Account Settings</div>

      <div className="flex flex-col lg:flex-row gap-8 mt-5 pl-4 mb-5">
        <div className="p-3 w-full rounded-2xl shadow-md bg-white">
          <div className="flex gap-2 px-6 mt-2">
            <div>
              <FiUser className="mt-2 w-5 h-5" />
            </div>
            <div className="font-bold text-2xl">Profile Information</div>
          </div>
          <div className="px-6 mt-4 ">
            <div>Full Name</div>
            <div className="text-gray-500">{user.name}</div>

            <div className="mt-3">Email</div>
            <div className="text-gray-500">{user.email}</div>

            {Prime && <div className="mt-3">Prime</div>}

            <button
              className="mt-3 w-full cursor-pointer p-1 hover:shadow-2xl border border-gray-400 flex gap-2 rounded-2xl justify-center "
              onClick={() => navigate("/editprofile")}
            >
              <FaRegEdit className="mt-1" />
              <div>Edit Profile</div>
            </button>
          </div>
        </div>

        <div className="p-4 w-full rounded-2xl shadow-md bg-white">
          <div className="flex gap-2 px-6 mt-2">
            <div>
              <IoMdNotificationsOutline className="mt-2 w-5 h-5" />
            </div>
            <div className="font-bold text-2xl">Notifications</div>
          </div>
          <div className=" mt-4 flex flex-col items-start relative ">
            <button
              className="px-6 cursor-poiter hover:underline"
              onClick={() => navigate("/EmailNotification")}
            >
              Email Notifications
            </button>
            <button
              className="mt-3 px-6 cursor-pointer hover:underline"
              onClick={() => navigate("/SmsAlerts")}
            >
              SMS Alerts
            </button>
            <button
              className="mt-3 px-6 cursor-pointer hover:underline"
              onClick={() => navigate("/PushNotification")}
            >
              Push Notification
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mt-5 pl-4 pb-8">
        <div className="p-3 w-full rounded-2xl shadow-md bg-white pb-4 ">
          <div className="flex gap-2 px-6 mt-2">
            <div>
              <IoShieldOutline className="mt-2 w-5 h-5" />
            </div>
            <div className="font-bold text-2xl">Security</div>
          </div>
          <div className="px-6 mt-4 ">
            {settingsdetails1.map((items)=>(
              <div key={items.id}>
            <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border border-gray-400 rounded-2xl ">
              <div
                className="text-left ml-4"
                onClick={() => navigate(items.navi)}
                >
                {items.name}
              </div>
            </button>
                </div>
            ))}
            
          </div>
        </div>

        <div className="p-3 w-full rounded-2xl shadow-md bg-white pb-4 ">
          <div className="flex gap-2 px-6 mt-2 ">
            <div>
              <MdOutlineContactSupport className="mt-2 w-5 h-5" />
            </div>
            <div className="font-bold text-2xl">Support</div>
          </div>
          <div className="px-6 mt-4 ">
             {settingsdetails2.map((items)=>(
              <div key={items.id}>
            <button className="mt-3 w-full cursor-pointer hover:shadow-2xl p-1 border border-gray-400 rounded-2xl ">
              <div
                className={`text-left ml-4 ${items.textcol}`}
                onClick={() => navigate(items.navi)}
                >
                {items.name}
              </div>
            </button>
                </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsProfile;
