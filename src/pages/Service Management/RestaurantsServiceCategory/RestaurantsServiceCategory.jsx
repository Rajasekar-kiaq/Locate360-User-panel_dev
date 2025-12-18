import SearchBar from '@/pages/Service Management/RestaurantsServiceCategory/Components/SearchBar'
import Pizza from '@/assets/RestaurantsServiceCategory/pizza.jpeg'
import HeroSection from '@/pages/Service Management/RestaurantsServiceCategory/Components/HeroSection'
import Filters from '@/pages/Service Management/RestaurantsServiceCategory/Components/FilterPage'
import { GrMenu } from "react-icons/gr";
import { RxCross2 } from "react-icons/rx";
import { FaAngleDown } from "react-icons/fa";
import { TbArrowsUpDown } from "react-icons/tb";
import RestaurantBuisnessCard from '@/pages/Service Management/RestaurantsServiceCategory/Components/RestaurantBusinessCard'
import { useState } from 'react';
import Hotels from '@/pages/Service Management/RestaurantsServiceCategory/Components/Hotels';
import HomeServices from '@/pages/Service Management/RestaurantsServiceCategory/Components/HomeServices';
import Contractors from '@/pages/Service Management/RestaurantsServiceCategory/Components/Contractors';
import AutoServices from '@/pages/Service Management/RestaurantsServiceCategory/Components/AutoServices';
import BeautySpa from '@/pages/Service Management/RestaurantsServiceCategory/Components/BeautySpa';
import { MdGridOn } from 'react-icons/md';

const RestaurantsServiceCategory=()=> {
  const[clicked,setClicked]=useState("Restraurants")
    const [input,setInput]=useState("")
    const[location,setLocation]=useState("")
    const [search, setSearch] = useState({ input:'',locations:''});
    const [filterRating,setFilterRating]=useState()
    const [filterPrice,setFilterPrice]=useState()
    const [view,setView]=useState("grid")
    const [dropDown,setDropDown]=useState(false)
    const [dropDownSearch,setDropDownSearch]=useState("Category")

  return (
    <div className='max-w-full'>
      <div>
        <SearchBar input={input} search={search} setSearch={setSearch} setInput={setInput} location={location} setLocation={setLocation}/>
      </div>
        <div className='-mt-7'>
            
            <HeroSection/>
        </div>
        <div className='flex w-[95%] mx-auto gap-5'>
            
            <div className='basis-[30%]'>
               <Filters 
               clicked={clicked}
               setClicked={setClicked}
               setFilterRating={setFilterRating}
               setFilterPrice={setFilterPrice}
               />
            </div>
            <div className='basis-[70%] relative'>
                <div className='flex gap-5 justify-end'>
                    <div className='bg-white px-3 py-0.5 w-50  flex items-center justify-between gap-5 shadow-md rounded-xl border border-gray-300' onClick={()=>setDropDown(!dropDown)}>
                        <span className='text-sm'><TbArrowsUpDown/></span>
                       <div className='relative inline-block'>
                         <button className=' py-1  rounded'>{dropDownSearch}</button>
                        <ul className={`${dropDown?"visible":"hidden"} absolute  w-40 bg-white border rounded shadow-lg `}>
                          <li onClick={()=>{setDropDownSearch("Restaurent") 
                            setClicked("Restraurants")} } className="px-4 py-1 hover:bg-gray-100 cursor-pointer">Restaurent</li>
                          <li onClick={()=>{setDropDownSearch("MostRelevent")
                            }
                          } className="px-4 py-1 hover:bg-gray-100 cursor-pointer">Most Relevent</li>
                          <li onClick={()=>{setDropDownSearch("Hotels") 
                            setClicked("Hotels")}} className="px-4 py-1 hover:bg-gray-100 cursor-pointer">Hotels</li>
                        </ul>
                       </div>
                        <span className='text-gray-300 pr-4'><FaAngleDown/></span>
                    </div>
                    <div className=' bg-gray-200 w-20 h-10 px-1 py-3  rounded-lg gap-2 flex items-center  justify-end'>
                    <button className={`${view==="grid"?" bg-white text-white":"bg-gray-200"} w-12 h-8  flex items-center justify-center  rounded-md`}
                    onClick={()=>setView("grid")}><MdGridOn /></button>
                    <button 
                     className={`${view==="List"?"bg-white text-white":"bg-gray-200"} w-12 h-8 p-1  flex items-center justify-center  rounded-md`} onClick={()=>setView("List")}>   <GrMenu /></button>
                    </div>
                </div>
                <div className={`mb-4 flex ${clicked==="Restraurants" ? "visible":"hidden"} cursor-pointer text-xs items-center rounded-xl w-25 p-1 justify-around bg-gray-300 `}
                onClick={()=>setClicked(!clicked)}>
                    <span >Restaurents</span>
                    <span className='hover:text-red-600 '><RxCross2/> </span>
                </div>
                <div className={`flex items-center ${clicked==="Restraurants" ? "visible":"hidden"} `} >
                    
                 <RestaurantBuisnessCard 
                 search={search} 
                 filterRating={filterRating} 
                 input={input} location={location}
                 filterPrice={filterPrice}
                 view={view}/>
                    
                </div>
             

                 <div className={`${clicked==="Hotels" ? "visible":"hidden"}`} >
                   <Hotels/>
                 </div>
                 <div className={`${clicked==="HomeServices" ? "visible":"hidden"}`} >
                   <HomeServices/>
                 </div>
                  <div className={`${clicked==="Contractors" ? "visible":"hidden"}`} >
                   <Contractors/>
                 </div>
                  <div className={`${clicked==="AutoServices" ? "visible":"hidden"}`} >
                   <AutoServices/>
                 </div>
                  <div className={`${clicked==="Beauty & Spa" ? "visible":"hidden"}`} >
                   <BeautySpa/>
                 </div>
            </div>
            
        </div>
        
      
    </div>
  )
}

export default RestaurantsServiceCategory
