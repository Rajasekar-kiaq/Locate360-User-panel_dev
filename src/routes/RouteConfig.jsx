import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '@/layout/MainLayout'
import Dashboard from '@/pages/Dashboard/Dashboard'
import SelectShowPage from '@pages/Bookings/Movie/SelectShowPage/SelectShowPage'
import SearchPage from '@pages/Service Management/SearchPage/SearchPage'
import DealsDiscountPage2 from '@/pages/Deals&Discounts/Deals&Discountpage2'
import DealsDiscountPage from '@/pages/Deals&Discounts/Deals&Discountpage'
import FoodDrinksPage from '@/pages/Bookings/Movie/MovieBookingPage/Food&DrinksPage.jsx'
import DthCard from '@/pages/Recharge&Billings/DTHRecharge/DthCard'
import DthBillDetails from '@/pages/Recharge&Billings/DTHRecharge/DthBillDetails'
import {routePath} from "./routePath.js"

const RouteConfig = () => {
  return (
    <>
     <Routes>
      <Route path={routePath.app.mainlayout} element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path={routePath.app.dashboard} element={<Dashboard />} />
         <Route path={routePath.app.selectshowpage} element ={<SelectShowPage/>} />
         <Route path={routePath.app.searchpage} element = {<SearchPage />} />
         <Route path={routePath.app.dealsdiscountpage2} element = {<DealsDiscountPage2 />} />
        <Route path={routePath.app.dealsdiscountpage1} element ={< DealsDiscountPage />} />
        <Route path={routePath.app.fooddrinks} element={<FoodDrinksPage />} />
        <Route path={routePath.app.dthcard} element={<DthCard />} />
        <Route path={routePath.app.billdetails} element={<DthBillDetails />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
    </>
  )
}

export default RouteConfig