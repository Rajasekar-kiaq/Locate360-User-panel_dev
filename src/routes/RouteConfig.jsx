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
import FromOurBlog from "@/pages/Blog/FromOurBlog/FromOurBlog";
import FromOurBlogDetails from "@/pages/Blog/FromOurBlog/FromOurBlogDetails";
import PlacesOverviewPage from "@/pages/Explore Places/Placesoverviewpage/PlacesOverviewPage";
import LoginPage from "@/pages/Auth/Login/LoginPage";
import VerifyOTP from "@/pages/Auth/Login/VerifyOTP";
import FlightTicketBookingCard from "@/pages/Bookings/FlightTicketsBooking/FlightTicketBookingCard";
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

        <Route path={routePath.app.fromourblog} element={<FromOurBlog />} />
        <Route path={routePath.app.blog} element={<FromOurBlogDetails />} />
        <Route path={routePath.app.placesoverview} element={<PlacesOverviewPage />} />
        <Route path={routePath.app.flightbooking} element={<FlightTicketBookingCard />} />


        <Route path={routePath.auth.loginpage} element={<LoginPage />} />
        <Route path={routePath.auth.verifyotp} element={<VerifyOTP />} />

      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
    </>
  )
}

export default RouteConfig; 

