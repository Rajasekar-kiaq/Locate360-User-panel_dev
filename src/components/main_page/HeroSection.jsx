import React, { useEffect, useState } from 'react'
import Restaurant from "@/assets/main_page_hero/restaurant_hero.jpg";
import { FaArrowRightLong } from "react-icons/fa6";
import Flight from "@/assets/main_page_hero/flight_bg.jpg"
import Hotel from "@/assets/main_page_hero/restaurant.jpeg"
import Travel from "@/assets/main_page_hero/image_db4.jpg"
import { RiArrowRightSLine,RiArrowLeftSLine } from "react-icons/ri";

const HeroSection = () => {
    const Images=[Restaurant,Flight,Hotel,Travel]
    const [current,setCurrent]=useState(0)
    const prevSlide=()=>{
        setCurrent(current === 0 ? Images.length-1:current-1)
    }
    const nextSlide=()=>{
        setCurrent(current ===  Images.length-1? 0:current+1)
    }
    useEffect(()=>{
        const timer=setInterval(nextSlide,5000);
        return ()=>clearInterval(timer)
    },[Images])
  return (
    <div className=''>
        
           <div 
            className="w-full max-sm:w-[95%] max-sm:mx-auto min-h-screen shadow-2xl text-white relative bg-cover bg-center "
            style={{ backgroundImage: `url(${Images[current]})` }}
              >
                <div className=' absolute top-50 max-md:top-30  left-15 text-white/85  space-y-5'>
                    <h1 className='text-6xl max-[650px]:text-4xl  font-extrabold'>24/7 Home Services</h1>
                    <p className='text-2xl text-white/70'>Emergency Services Available round the clock</p>
                    <p className='ml-10 text-xl py-3 flex items-center gap-4 cursor-pointer'>Get Help Now <span><FaArrowRightLong /></span></p>
                </div>

                <div className='ab absolute bottom-10 left-1/2 flex items-center gap-3 -translate-x-1/2'>
                    <button onClick={prevSlide}
                     className='w-10 h-10 rounded-full cursor-pointer bg-white/40 flex items-center justify-center'>
                          <RiArrowLeftSLine/>
                     </button>
                    {Images.map((_,index)=>{
                        return(
                            <>
                            <button key={index} onClick={()=>setCurrent(index)}
                             className={` ${current ===index? "w-8 h-3 bg-white":"w-3 h-3 bg-white/45"} rounded-full cursor-pointer flex items-center justify-center`}>
                            
                             </button>
                    </>
                        )
                    })}
                    <button onClick={nextSlide}
                      className='w-10 h-10 rounded-full cursor-pointer bg-white/40 flex items-center justify-center'>
                         <RiArrowRightSLine />
                     </button>
                    
                </div>
            </div>
            
      
         
          </div>
  )
}

export default HeroSection
