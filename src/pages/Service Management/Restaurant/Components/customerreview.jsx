import React from "react";

export const CustomerReview = () => {
  return (
    <>
      <div className="mt-3 p-3 w-full shadow-lg rounded-lg bg-white flex">
        {/* <div className="mt-5 p-3 shadow-md rounded-full"></div> */}
        <div className="mt-4 ml-4 w-[70px] h-[60px] rounded-full bg-gray-300 text-center font-bold text-xl items-center flex justify-center">
          JD
        </div>
        <div className="flex-col">
          <h2 className="mt-4 font-black ml-4 text-xl">John Doe</h2>
          <div className="flex">
            <h3 className="ml-3  flex-col">⭐⭐⭐⭐⭐</h3>
            <p className="text-gray-400 ml-4">Nov 10, 2025</p>
          </div>
          <p className="mt-3 ml-4">
            Absolutely amazing experience! The food was delicious and the
            service was impeccable. The ambiance is perfect for a special
            dinner. Highly recommend the butter chicken and garlic naan!
          </p>
          <div className="flex">
            <span className=" mt-2 ml-2 text-2xl hover:text-black">👍</span>
            <p className="mt-4">helpful</p>
            <div className="shadow-lg bg-gray-50 mt-2 ml-2 p-1.5  rounded-xl ">
              24
            </div>

            <span className="text-2xl ml-9 mt-2">💬</span>
            <p className="mt-3">comment</p>
          </div>

          <div className="w-full bg-gray-100 shadow-lg rounded-xl mt-4 p-4">
            <div className="flex items-center relative">
              <div className="w-[50px] h-[50px] rounded-full bg-gray-200 flex items-center justify-center">
                {" "}
                <span className="text-2xl">💬</span>
              </div>

              <p className="font-bold ml-3 mb-3">Response from business</p>
              <div className="ml-4 mb-3 bg-linear-to-r from-red-700 to-blue-800 rounded-md px-3 py-1 text-white absolute end-10 top-2">
                owner
              </div>
            </div>
            <div className="mt-3 ">
              <p className="text-gray-600 ">
                Thank you for your wonderful review! We're thrilled you enjoyed
                your experience with us. Looking forward to serving you again
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 p-3 w-full shadow-lg rounded-lg bg-white flex">
        {/* <div className="mt-5 p-3 shadow-md rounded-full"></div> */}
        <div class="mt-4 ml-4 w-[70px] h-[60px] rounded-full bg-gray-300 text-center font-bold text-xl items-center flex justify-center">
          SS
        </div>
        <div className="flex-col">
          <h2 className="mt-4 font-black ml-4 text-xl">Sarah Smith</h2>
          <div className="flex">
            <h3 className="ml-3  flex-col text-gray-400">
              ⭐⭐⭐⭐<i class="ri-star-fill"></i>
            </h3>
            <p className="text-gray-400 ml-4">Nov 8, 2025</p>
          </div>
          <p className="mt-3 ml-4">
            Absolutely amazing experience! The food was delicious and the
            service was impeccable. The ambiance is perfect for a special
            dinner. Highly recommend the butter chicken and garlic naan!
          </p>
          <div className="flex">
            <span className=" mt-2 ml-2 text-2xl hover:text-black">👍</span>
            <p className="mt-4">helpful</p>
            <div className="shadow-md bg-gray-50 mt-2 ml-2 p-1.5  rounded-xl ">
              12
            </div>

            <span className="text-2xl ml-9 mt-2">💬</span>
            <p className="mt-3">comment</p>
          </div>
        </div>
      </div>
    </>
  );
};
