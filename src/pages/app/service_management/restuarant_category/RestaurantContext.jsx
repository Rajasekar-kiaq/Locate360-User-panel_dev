import { createContext, useState } from "react";

export const RestaurantContext = createContext(null)


export const RestaurantContextProvider = ({children}) => {

    const[category,setCategory]=useState("Restaurants")
    const[minRating,setMinRating]=useState(0)
    const[minPrice,setMinPrice]=useState(0)
    const[search,setSearch]=useState()
  return (
    <RestaurantContext.Provider value={{category,setCategory,minRating,setMinRating,minPrice,setMinPrice,search,setSearch}}>
       {children}
        </RestaurantContext.Provider>
  )
}
