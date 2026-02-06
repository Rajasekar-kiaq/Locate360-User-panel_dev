import HeroSection from '@/components/main_page/HeroSection'
import React from 'react'
import DealsDiscountPage from '../deals_discounts/Deals&Discountpage'
import RestaurantBuisnessCard from '@/components/restaurant_service_category/RestaurantBusinessCard'
import MoveListsComp from '../bookings/movie/MovieListPage'
import FromOurBlog from '../blog/FromOurBlog'
import Curated from '@/components/main_page/Curated'
import InstantServices from '@/components/dashboard/InstantServices'
import TrendingNow from '@/components/dashboard/Trending'
import PopularCities from '@/components/dashboard/PopularCities'
import Download from '@/components/dashboard/Download'
import Card from '@/components/main_page/Card'
import Icons from '@/components/dashboard/Icons'

const Dashboard = () => {
  
  return (
    <div className='flex flex-col gap-8' >

      <HeroSection/>
      <Icons />
      <InstantServices />
      <Card />
      <Curated />
      <DealsDiscountPage/>
      <div className=''>

      <div className='  px-4   '>
      {}  
      <RestaurantBuisnessCard   view = {"grid"} clicked={"Restaurants"}/>

    
      </div>
      </div>

      <MoveListsComp/>
      <div className='px-8'>
      <FromOurBlog/> </div>
      <TrendingNow />
      <PopularCities />
      <Download />

    </div>
  )
}

export default Dashboard