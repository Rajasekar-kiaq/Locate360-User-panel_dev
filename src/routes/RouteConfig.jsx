import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from '@/layout/MainLayout'
import Dashboard from '@/pages/app/Dashboard/Dashboard.jsx'
import FoodDrinksPage from '@/pages/app/Bookings/Movie/MovieBookingPage/Food&DrinksPage.jsx'
import DthCard from '@/pages/app/Recharge&Billings/DTHRecharge/DthCard.jsx'
import DthBillDetails from '@/pages/app/Recharge&Billings/DTHRecharge/DthBillDetails.jsx'
import {routePath} from "./routePath.js"

const RouteConfig = () => {
  return (
    <>
     <Routes>
      <Route path={routePath.app.mainlayout} element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path={routePath.app.dashboard} element={<Dashboard />} />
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