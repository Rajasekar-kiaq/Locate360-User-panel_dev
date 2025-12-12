import SearchBar from './Components/SearchBar'
import Pizza from '../../../../public/RestaurantsServiceCategory/pizza.jpeg'
import HeroSection from './Components/HeroSection'
import Filters from './Components/FilterPage'
import { GrMenu } from "react-icons/gr";
import { RxCross2 } from "react-icons/rx";
import { FaAngleDown } from "react-icons/fa";
import { TbArrowsUpDown } from "react-icons/tb";
import RestaurantBuisnessCard from './Components/RestaurantBusinessCard'

function RestaurantsServiceCategory() {
  return (
    <div className='max-w-full'>
        <div className='w-[95%] mx-auto  flex items-center justify-center '>
         <div className="flex  flex-1items-center mt-10 gap-2 ">
          <img
            src={`${Pizza}`}
            alt="logo"
            className="w-9 h-9 p-1 rounded-full bg-gray-200"
          />
          <h1 className="font-semibold text-xl text-gray-800">LocalFind</h1>
        </div>
        <div className='flex-3'>
           <SearchBar/> 
        </div>
        </div>
        <div className='-mt-7'>
            
            <HeroSection/>
        </div>
        <div className='flex w-[95%] mx-auto gap-5'>
            
            <div className='basis-[30%]'>
               <Filters/>
            </div>
            <div className='basis-[70%] relative'>
                <div className='flex gap-5 justify-end'>
                    <p className='bg-white px-3 py-0.5 flex items-center gap-5 shadow-md rounded-xl border border-gray-300'>
                        <span className='text-sm'><TbArrowsUpDown/></span>
                        <span>Most Relevent</span>
                        <span className='text-gray-300'><FaAngleDown/></span>
                    </p>
                    <p className='bg-gray-200 w-17 h-7 px-1 py-3  rounded-lg gap-2 flex items-center  justify-end'>
                        <span className='bg-white w-9 h-6  rounded-md'></span>
                     <span className='pr-3 py-3'>   <GrMenu /></span>
                        </p>
                </div>
                <div className='mb-4 flex  text-xs items-center rounded-xl w-25 p-1 justify-around bg-gray-200 '>
                    <span >Restaurents</span>
                    <span><RxCross2/> </span>
                </div>
                <div className='flex items-center  '>
                    
                 <RestaurantBuisnessCard/>
                    
                </div>
              <div>
                    <p className=" absolute  w-15 h-15 top-60 -right-8  rounded-full flex items-center
            justify-center bg-linear-to-r from-black/70  to-white
             text-white">
                        <GrMenu />
                    </p>
                 </div>
            </div>
        </div>
        
      
    </div>
  )
}

export default RestaurantsServiceCategory
