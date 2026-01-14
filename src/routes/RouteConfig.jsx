import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '@/layout/AppLayout.jsx'
import Dashboard from '@/pages/App/Dashboard/Dashboard.jsx';
import SelectShowPage from '@pages/App/Bookings/Movie/SelectShowPage/SelectShowPage'
import SearchPage from '@pages/App/Service Management/SearchPage/SearchPage'
import DealsDiscountPage2 from '@/pages/App/Deals&Discounts/Deals&Discountpage2'
import DealsDiscountPage from '@/pages/App/Deals&Discounts/Deals&Discountpage'
import FoodDrinksPage from '@/pages/App/Bookings/Movie/MovieBookingPage/Food&DrinksPage.jsx'
import DthCard from '@/pages/App/Recharge&Billings/DTHRecharge/DthCard'
import DthBillDetails from '@/pages/App/Recharge&Billings/DTHRecharge/DthBillDetails'
// import FromOurBlog from "@/pages/App/Blog/FromOurBlog/FromOurBlog";
// import FromOurBlogDetails from "@/pages/App/Blog/FromOurBlog/FromOurBlogDetails";
// import PlacesOverviewPage from "@/pages/App/Explore Places/Placesoverviewpage/PlacesOverviewPage";
// import LoginPage from "@/pages/Auth/Login/LoginPage";
// import VerifyOTP from "@/pages/Auth/Login/VerifyOTP";
// import FlightTicketBookingCard from "@/pages/App/Bookings/FlightTicketsBooking/FlightTicketBookingCard";
import { routePath } from "./routePath.js"
import AppLayout from "@/layout/AppLayout.jsx";
import AuthLayout from '@/layout/AuthLayout.jsx'

const RouteConfig = () => {
  return (
    <>
      <Routes>

        <Route path='/' element={<AppLayout />}>
          <Route path={routePath.app.mainlayout} element={<AppLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path={routePath.app.dashboard} element={<Dashboard />} />
            <Route path={routePath.app.selectshowpage} element={<SelectShowPage />} />
            <Route path={routePath.app.searchpage} element={<SearchPage />} />
            <Route path={routePath.app.dealsdiscountpage2} element={<DealsDiscountPage2 />} />
            <Route path={routePath.app.dealsdiscountpage1} element={< DealsDiscountPage />} />

            <Route path={routePath.app.fooddrinks} element={<FoodDrinksPage />} />
            <Route path={routePath.app.dthcard} element={<DthCard />} />
            <Route path={routePath.app.billdetails} element={<DthBillDetails />} />

            {/* <Route path={routePath.app.fromourblog} element={<FromOurBlog />} />
            <Route path={routePath.app.blog} element={<FromOurBlogDetails />} />
            <Route path={routePath.app.placesoverview} element={<PlacesOverviewPage />} />
            <Route path={routePath.app.flightbooking} element={<FlightTicketBookingCard />} /> */}

          </Route>

          <Route path='/' element={<AuthLayout />}>
            {/* <Route path={routePath.auth.loginpage} element={<LoginPage />} />
            <Route path={routePath.auth.verifyotp} element={<VerifyOTP />} /> */}
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </>
  )
}

export default RouteConfig;