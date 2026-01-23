import HeroSection from '@/components/MainPage/HeroSection'
import React from 'react'
import DealsDiscountPage from '../Deals&Discounts/Deals&Discountpage'
import RestaurantBuisnessCard from '@/components/RestarentServiceCategory/RestaurantBusinessCard'
import MoveListsComp from '../Bookings/Movie/MovieListPage'
import FromOurBlog from '../Blog/FromOurBlog/FromOurBlog'
import Curated from '@/components/MainPage/Curated'

const Dashboard = () => {
  return (
    <div className='flex flex-col gap-8' >

      <HeroSection/>
      <Curated />
      <DealsDiscountPage/>
      <div className='flex flex-row justify-between'>
          <RestaurantBuisnessCard  view = {"grid"}/>
      </div>
      <MoveListsComp/>
      <FromOurBlog />

    </div>
  )
}

export default Dashboard