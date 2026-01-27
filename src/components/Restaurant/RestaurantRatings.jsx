import React ,{ useState } from "react";
import { useNavigate } from "react-router-dom";


export const RestaurantRating = () => {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);
  // const [count1, setCount1] = useState(13);

  const cmdData = [
    {
      profileid: "JD",
      username: "John doe",
      userRating: "⭐⭐⭐⭐⭐",
      cmdDate: "Nov 10, 2025",
      usercmd:
        "Absolutely amazing experience! The food was delicious and the service was impeccable. The ambiance is perfect for a special dinner. Highly recommend the butter chicken and garlic naan!",
      ownercmdicon: "💬",
      ownericon: true,
      ownerdiv: true,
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
    <div className="mt-4 p-4 shadow-lg rounded-2xl bg-white w-full">
      <div className="flex items-center justify-between gap-10 text-xl font-bold">
        ⭐ Customer Reviews
        <div className="p-3 shadow-xl rounded-md bg-amber-10 text-dark font-medium text-base cursor-pointer">
          {" "}
          <button className="cursor-pointer" onClick={() => navigate("")}>
            write a review
          </button>
        </div>
      </div>

      <div className="mt-3 p-2 w-full shadow-lg rounded-md bg-blue-100 ">
        <div className="mt-3 text-center lg:text-5xl md:text-3xl font-bold">4.5</div>
        <div className="mt-2 text-center text-gray-400 lg:text-2xl md:xl">
          ⭐⭐⭐⭐<i class="ri-star-fill"></i>
        </div>
        <p className="text-gray-600 text-center lg:text-xl md:text-lg">based on 234</p>
        <p className="text-gray-600 text-center lg:text-xl md:text-lg">reviews</p>

        <div className="mt-5 ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">5⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: "70%" }}
            ></div>
          </div>
          <h3 className="w-10 text-gray-500">164</h3>
        </div>

        <div className="mt-5  ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">4⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: "23%" }}
            ></div>
          </div>
          <h3 className="w-10 text-gray-500">47</h3>
        </div>

        <div className="mt-5 ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">3⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div className="bg-black h-2 rounded" style={{ width: "7%" }}></div>
          </div>
          <h3 className="w-10 text-gray-500">16</h3>
        </div>

        <div className="mt-5 ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">2⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: "2.5%" }}
            ></div>
          </div>
          <h3 className="w-10 text-gray-500">5</h3>
        </div>

        <div className="mt-5 ml-4 flex items-center gap-6 ">
          <h2 className="w-10 font-bold">1⭐</h2>
          <div className="flex-1 bg-gray-400 h-2  rounded">
            <div
              className="bg-black h-2 rounded"
              style={{ width: "1.5%" }}
            ></div>
          </div>
          <h3 className="w-10 text-gray-500">2</h3>
        </div>
      </div>

      {/* cmt sction */}

      {cmdData.map((item, index) => (
        <div className="mt-3 p-3 w-full shadow-lg rounded-lg bg-white flex">
          <div className="mt-4 ml-4 lg:w-[70px] lg:h-[60px] md:w-[50px] md:h-[30px] rounded-full bg-gray-300 text-center font-bold text-xl items-center flex justify-center">
            {item.profileid}
          </div>
          <div className="flex-col">
            <h2 className="mt-4 font-black ml-4 text-xl">{item.username}</h2>
            <div className="flex">
              <h3 className="ml-3  flex-col">{item.userRating}</h3>
              <p className="text-gray-400 ml-4">{item.cmdDate}</p>
            </div>
            <p className="mt-3 ml-4 lg:text-xl md:text-md">{item.usercmd}</p>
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
            <div
              className={`${
                item.ownerdiv ? "visible" : "hidden"
              } w-full bg-gray-100 shadow-lg rounded-xl mt-4 p-4`}
            >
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

                <div
                  className={`${
                    item.ownericon ? "visible" : "hidden"
                  } ml-4 mb-3 bg-linear-to-r from-red-700 to-blue-800 rounded-md px-3 py-1 text-white absolute end-10 top-2`}
                >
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
    </div>
  );
};
