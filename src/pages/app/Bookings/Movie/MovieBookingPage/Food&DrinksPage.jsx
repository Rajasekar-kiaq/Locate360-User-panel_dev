import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { LuTicket } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { SlCalender } from "react-icons/sl";
import { LuClock4 } from "react-icons/lu";
import { LuPopcorn } from "react-icons/lu";
import { LuCoffee } from "react-icons/lu";
import { FaRegStar } from "react-icons/fa6"; 

const FoodDrinksPage = ({updateBooking}) => {

  const navigate = useNavigate();

  const menuItems = [
    { id: 1, name: "Popcorn(Large)", icon: LuPopcorn, price: 25, items: 0 },
    { id: 2, name: "Popcorn(Medium)", icon: LuPopcorn, price: 15, items: 0 },
    { id: 3, name: "Coke(Large)", icon: LuCoffee, price: 25, items: 0 },
    { id: 4, name: "Nachos", icon: LuPopcorn, price: 18, items: 0 },
    {
      id: 5,
      name: "Combo(Popcorn + Coke)",
      icon: LuPopcorn,
      price: 32,
      items: 0,
    },
  ]


  const [add, setAdd] = useState({})

  const [menu, setMenu] = useState([])
<<<<<<< HEAD
=======
 
>>>>>>> f9c934c5e39dfce24d25aacae9713dc6cc73176a

  const addFood = () => {
    return Object.values(add).map((item) => (
                          console.log(item.name),
                          console.log(item.price * item.qty)
                      
                //       <div
                //       key={item.id}
                //       className="flex justify-between">
                //   <h2 className="font-semibold text-sm">{item.name} ({item.qty})</h2>
                //   <h2 className="font-semibold text-sm">$ {item.price * item.qty}</h2>
                // </div>
                    ))
  }

  const [total, setTotal] = useState(0)

  const calculateTotal = () => {
    return Object.values(add).reduce(
                (sum, item) => sum + item.price * item.qty, 0
              )
  }

<<<<<<< HEAD
  useEffect(() => {
    const menuItems = addFood()
    setMenu(menuItems)
    const newTotal = calculateTotal()
    setTotal(newTotal)
    console.log(menuItems)
  }, [add])
=======
 useEffect(() => {
    const newTotal = calculateTotal()
    setTotal(newTotal)
    updateBooking(prev => ({
      ...prev,
      total,
      add,
    }));
  }, [add, total])

>>>>>>> f9c934c5e39dfce24d25aacae9713dc6cc73176a
 
  const addItem = (item) => {
    setAdd((prev) => ({
      ...prev,
      [item.id]: {...item, qty:1},
      
    }))
  }

  const increaseQty = (id) => {
    setAdd((prev) => ({
      ...prev,
      [id]: {...prev[id], qty:prev[id].qty + 1}
    }))
  }

  const decreaseQty = (id) => {
    setAdd((prev) => {
      if(prev[id].qty === 1){
        const updated = {...prev}
        delete updated[id]
        return updated
      }
      return{
        ...prev,
        [id]:{...prev[id], qty:prev[id].qty -1}
      }
    })
  }


  return (
    <>
   

      <div className="w-full bg-gray-50 py-6">
        <div className="bg-white rounded-xl shadow-xl mx-2 md:mx-18">
          <div className="flex justify-start">
            <LuPopcorn className="h-5 w-6 ml-4 mt-4 md:mt-5 " />
            <h2 className="font-bold text-sm md:text-lg px-2 py-4 md:py-4 ">
              Food & Beverages
            </h2>
          </div>
          <div>
            <div className="flex flex-col justify-center items-center md:mx-4 mx-2">
            {menuItems.map((item) => (
              <div
              key={item.id}
              className="border border-gray-300 rounded-xl mx-auto mb-4 w-full rounded-xl flex justify-between">
            <div className="flex justify-start">
              <div className="mx-2 my-4 h-10 rounded-xl bg-orange-200">
                <item.icon className="h-5 w-6 mx-2 my-2 text-orange-600" />
              </div>
              <div className="md:px-2 py-2">
                <h2 className="font-bold text-xs md:text-sm">{item.name}</h2>
                <h2 className="font-bold text-xs md:text-sm">{item.price}</h2>
                <h2 className="font-bold text-xs md:text-sm">{item.items}</h2>
              </div>
            </div>
            <div className="my-auto mx-2">
              {!add[item.id] ? (
                <button
                  onClick={() => addItem(item)}
                  className="font-medium cursor-pointer bg-gray-800 hover:bg-black rounded-2xl text-white text-xs md:text-sm px-2 md:px-4 py-1"
                >
                  Add
                </button>
              ) : (
                <div className="flex justify-between my-auto mx-2 h-6 bg-gray-200 rounded-lg">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="text-sm font-medium md:px-4 px-2"
                  >
                    -
                  </button>
                  <span className="md:text-sm text-xs font-medium my-auto">
                    {add[item.id].qty}
                  </span>
                  <button
                    onClick={() => increaseQty(item.id)}
                    className="text-sm font-medium md:px-4 px-2"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
            ))}
            </div>
          </div>
         
        </div>
      </div>
    </>
  );
};

export default FoodDrinksPage;