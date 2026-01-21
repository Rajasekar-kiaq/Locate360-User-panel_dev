import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const RestaurantCustomerReview = () => {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);
  // const [count1, setCount1] = useState(13);

  const cmdData = [
    {
      profileid: "JD",
      username: "John doe",
      userRating : "⭐⭐⭐⭐⭐" ,
      cmdDate: "Nov 10, 2025",
      usercmd:
        "Absolutely amazing experience! The food was delicious and the service was impeccable. The ambiance is perfect for a special dinner. Highly recommend the butter chicken and garlic naan!",
      ownercmdicon: "💬",
      ownericon: true,
      ownerdiv:true,
      ownertitle: "Response from business",
      ownercmd:
        "Thank you for your wonderful review! We're thrilled you enjoyed your experience with us. Looking forward to serving you again",
    },
    {
      profileid: "SS",
      username: "Sarah Smith",
      userRating: "⭐⭐⭐⭐",
      cmdData: " Nov 08 2025",
      usercmd:
        "Greate food and nice atmosphere. The only sownside was the wait a reservation. But overall, worth the visit!",
      ownercmdicon: false,
      ownertitle: false,
      ownercmd: false,
    }
    
  ];
  return (
    <>
      {cmdData.map((item, index) => (
        <div className="mt-3 p-3 w-full shadow-lg rounded-lg bg-white flex">
          <div className="mt-4 ml-4 w-[70px] h-[60px] rounded-full bg-gray-300 text-center font-bold text-xl items-center flex justify-center">
            {item.profileid}
          </div>
          <div className="flex-col">
            <h2 className="mt-4 font-black ml-4 text-xl">{item.username}</h2>
            <div className="flex">
              <h3 className="ml-3  flex-col">{item.userRating}</h3>
              <p className="text-gray-400 ml-4">{item.cmdDate}</p>
            </div>
            <p className="mt-3 ml-4">{item.usercmd}</p>
            <div
              className="flex cursor-pointer"
              onClick={() => setCount(count + 1)}
            >
              <span className=" mt-2 ml-2 text-2xl hover:text-black">👍</span>
              <button className="mt-4">helpful</button>
              <div className="shadow-lg bg-gray-50 mt-2 ml-2 p-1.5  rounded-xl">
                <button>{count}</button>
              </div>

              <button
                onClick={() => navigate("")}
                className="text-2xl ml-9 mt-2 cursor-pointer"
              >
                💬
              </button>
              <p className="mt-3">comment</p>
            </div>  

            {/* owner cmd section */}
            <div className={`${item.ownerdiv ? "visible" : "hidden"} w-full bg-gray-100 shadow-lg rounded-xl mt-4 p-4`}>
              <div className="flex items-center relative">
                <div
                  className={`${
                    item.ownercmdicon ? "visible" : "hidden"
                  } w-[50px] h-[50px] rounded-full bg-gray-200 flex items-center justify-center`}
                >
                  {" "}
                  <span className="text-2xl">{item.ownercmdicon}</span>
                </div>
                <div className={`${item.ownertitle ? "visible" : "hidden"}`}>
                  <p className="font-bold ml-3 mb-3">{item.ownertitle}</p>
                </div>

                <div className={`${item.ownericon ? "visible" : "hidden"} ml-4 mb-3 bg-linear-to-r from-red-700 to-blue-800 rounded-md px-3 py-1 text-white absolute end-10 top-2`}>
                  owner
                </div>
              </div>
              <div className={`${item.ownercmd ? "visible" : "hidden"} mt-3`}>
                <p className="text-gray-600 ">{item.ownercmd}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};
