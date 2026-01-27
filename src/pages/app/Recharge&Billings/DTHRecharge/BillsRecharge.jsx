import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useForm } from "react-hook-form";
import { useNavigate } from 'react-router-dom';
import { TbDeviceTvOld } from "react-icons/tb";
import { FaArrowRight } from "react-icons/fa6";
import BillsRechargeData from '@/components/Bills&Recharge/BillsRechargeData';

const BillsRecharge = () => {

  const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors }
      } = useForm();

      const [bill, setBill] = useState(false)

      const handlePay = (data) => {
        console.log('form data: ',data)
        setBill(true)
      }

      if(bill){
        return (
          <BillsRechargeData 
          data={{
            name: "DTH",
            logobg: "bg-violet-200 text-violet-900",
            logo: TbDeviceTvOld,
            title: "Bill Details",
            accountNumber: "1234567",
            consumerName: "Jhon Doe",
            serviceProvider: "Airtel Digital TV",
            billingPeriod: "Nov 2025",
            amountPay: "$91",
          }}
          pay={() => navigate('paymentpage')}
          />
        )
      }

      const billData = [
        {
          name: "DTH",
          logo1: TbDeviceTvOld,
          logo2: FaArrowRight,
          bg1: "bg-violet-600 bg-linear-to-r from-purple-400 to-violet-600",
          bg2: "bg-violet-200 text-violet-900",
          title: "DTH",
          details: "Enter your details below",
          button: "Fetch Bill",
          fields: [
            {
              id: 1,
              label: "Customer Id / RMN",
              name: "Customerid",
              type: "text",
              placeholder: "1234567",
              validation: {required: "This field is required"},
          },
              {
              id: 2,
              label: "Service Provider",
              name: "Provider",
              type: "text",
               placeholder: "Airtel",
             validation: {required: "This field is required"},
            },
          ],
        },
         
      ];
      
  
    const {id} = useParams()
    
    const filterBill = billData.find(
      (item) => item.name === id
    )

   

  return (
    <>
     <form onSubmit={handleSubmit(handlePay)}>
            <div className="flex justify-center items-center">
                      <div className="w-full max-w-6xl mx-auto my-8 rounded-xl shadow-xl bg-white ">
                <div className={`${filterBill.bg1} rounded-t-xl`}>
                  <div className="flex justify-start gap-2 p-4">
                    <div className={`${filterBill.bg2} rounded-3xl my-auto p-3`}>
                      <filterBill.logo1 className="my-auto text-white" />
                    </div>
                    <div className="flex flex-col">
                      <h2 className="font-bold text-lg text-white">{filterBill.title}</h2>
                      <h3 className="font-normal text-sm text-white">
                        {filterBill.details}
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="mx-6 mt-8">
                    {filterBill.fields.map((field) => (
                        <div
                        key={field.id}
                        >
                            <label className="block">
                    <h3 className="text-sm font-semibold">{field.label}</h3>
                  </label>
                  <input
                  type={field.type}
                    {...register(field.name, field.validation)}
                    className="border border-gray-300 w-full text-sm rounded p-1 my-1"
                    placeholder={field.placeholder}
                  />
                  {errors[field.name] && (
                    <p className="text-red-700 font-normal text-xs">
                      {errors[field.name].message}
                    </p>
                  )}
                        </div>
                    ))}
                  
                </div>
                <div className="mx-6">
                  <button
                    type="submit"
                    className="my-4 bg-gray-800 hover:bg-black rounded-xl w-full flex justify-center gap-3 p-1"
                  >
                    <h2 className="font-semibold text-white text-xs md:text-sm">
                      {filterBill.button}
                    </h2>
                    <filterBill.logo2 className="my-auto text-xs md:text-sm text-white" />
                  </button>
                </div>
              </div>
                
                
              
            </div>
          </form>
    </>
  )
}

export default BillsRecharge