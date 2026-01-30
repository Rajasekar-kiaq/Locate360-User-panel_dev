import HeroSection from '@/components/MainPage/HeroSection'
import React from 'react'
import DealsDiscountPage from '../Deals&Discounts/Deals&Discountpage'
import RestaurantBuisnessCard from '@/components/RestarentServiceCategory/RestaurantBusinessCard'
import MoveListsComp from '../Bookings/Movie/MovieListPage'
import FromOurBlog from '../Blog/FromOurBlog/FromOurBlog'
import Curated from '@/components/MainPage/Curated'
import InstantServices from '@/components/Dashboard/instantservices'
import TrendingNow from '@/components/Dashboard/Trending'
import PopularCities from '@/components/Dashboard/popularCities'
import Download from '@/components/Dashboard/download'
import Card from '@/components/MainPage/Card'
import Icons from '@/components/Dashboard/Icons'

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
        
      <RestaurantBuisnessCard   view = {"grid"}/>

    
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