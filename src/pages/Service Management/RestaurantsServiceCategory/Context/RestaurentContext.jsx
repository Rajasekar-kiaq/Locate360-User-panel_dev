import { createContext, useState } from "react";

export const RestaurentContext=createContext();

export const RestaurentProvider=({children})=>{
      const[clicked,setClicked]=useState("Restraurants")
        const [input,setInput]=useState("")
        const[location,setLocation]=useState("")
        const [search, setSearch] = useState({ input:'',locations:''});
        const [filterRating,setFilterRating]=useState()
        const [filterPrice,setFilterPrice]=useState()
        const [view,setView]=useState()
        const [dropDown,setDropDown]=useState(false)
        const [dropDownSearch,setDropDownSearch]=useState("Category")
    return(
        <>
        <RestaurentContext.Provider>
            {children}
        </RestaurentContext.Provider>
        </>
    )

}