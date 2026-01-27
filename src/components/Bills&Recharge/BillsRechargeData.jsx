import React from 'react'

const BillsRechargeData = ({data, pay}) => {
  return (
    <>
    <div className="flex justify-center items-center">
            <div className=" w-full max-w-6xl mx-auto my-8 rounded-xl shadow-xl bg-white">
              <div className="flex justify-start gap-2 m-4">
                <div className={`${data.logobg} rounded-3xl my-auto p-3`}>
                  <data.logo className="my-auto text-purple-700" />
                </div>
                <h2 className="font-bold text-lg my-auto">{data.title}</h2>
              </div>
              <div className="mx-6 my-6 bg-gray-100 rounded-xl">
                <div className="flex flex-col gap-3 py-4 px-4">
                  <div className="flex justify-between px-4">
                    <h3 className="font-medium text-xs md:text-sm text-gray-700">
                      Account Number
                    </h3>
                    <h3 className="font-semibold text-xs md:text-sm ">
                      {data.accountNumber}
                    </h3>
                  </div>
                  <div className="flex justify-between px-4">
                    <h3 className="font-medium text-xs md:text-sm text-gray-700">
                      Consumer Name
                    </h3>
                    <h3 className="font-semibold text-xs md:text-sm">
                      {state.name}
                    </h3>
                  </div>
                  <div className="flex justify-between px-4">
                    <h3 className="font-medium text-xs md:text-sm text-gray-700">
                      Service Provider
                    </h3>
                    <h3 className="font-semibold text-xs md:text-sm">
                      {state.provider}
                    </h3>
                  </div>
                  <div className="flex justify-between px-4">
                    <h3 className="font-medium text-xs md:text-sm text-gray-700">
                      Billing period
                    </h3>
                    <h3 className="font-semibold text-xs md:text-sm">
                      {state.period}
                    </h3>
                  </div>
                  <hr className="mx-4 text-gray-300" />
                  <div className="flex justify-between px-4">
                    <h3 className="font-semibold text-sm md:text-lg">
                      Amount Payable
                    </h3>
                    <h3 className="font-semibold text-sm md:text-lg">
                      {state.amtPay}
                    </h3>
                  </div>
                </div>
              </div>
              <div className="mx-6">
                <button
                onClick={pay}
                className="my-4 bg-gray-800 hover:bg-black rounded-xl w-full flex justify-center gap-3 p-1">
                  <h2
                    className="font-semibold text-white text-xs md:text-sm"
                  >
                    Pay Now
                  </h2>
                  <FaArrowRight className="my-auto text-white" />
                </button>
              </div>
            </div>
          </div>
    </>
  )
}

export default BillsRechargeData