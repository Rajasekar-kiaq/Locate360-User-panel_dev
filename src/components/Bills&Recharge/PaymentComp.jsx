import React from 'react'

const PaymentComp = ({icon, label, detail, value, selected, onSelect, bgText}) => {
  return (
    <>
     <div
     onClick={() => onSelect(value)}
     className="border border-gray-400 rounded-xl hover:bg-blue-100 hover:outline-2 outline-black">
                  <div className="flex justify-start p-3 gap-3">
                    <input type="radio" className="my-auto" checked={selected === value}
                    readOnly
                    />
                    <div className={`${bgText} m-2 p-3 rounded-xl`}>
                      {icon}
                    </div>
                    <div className="flex flex-col my-auto">
                      <h2 className="font-semibold text-sm">{label}</h2>
                      <h3 className="font-medium text-xs text-gray-700">
                        {detail}
                      </h3>
                    </div>
                  </div>
                </div>
    </>
  )
}

export default PaymentComp