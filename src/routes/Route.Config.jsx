import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '@pages/Dashboard/Dashboard'
import SelectShowPage from '@pages/Bookings/Movie/SelectShowPage/SelectShowPage'
import SearchPage from '@pages/Service Management/SearchPage/SearchPage'
import DealsDiscountPage2 from '@/pages/Deals&Discounts/Deals&Discountpage2'
import DealsDiscountPage from '@/pages/Deals&Discounts/Deals&Discountpage'

import {routePath} from "./Route.js";

const RouteConfig = () => {
  return (
    <Routes>
          <Route path={routePath.base} element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path={routePath.app.dashboard} element={<Dashboard />} />
            <Route path={routePath.app.selectshowpage} element ={<SelectShowPage/>} />
            <Route path={routePath.app.searchpage} element = {<SearchPage />} />
             <Route path={routePath.app.dealsdiscountpage2} element = {<DealsDiscountPage2 />} />
             <Route path={routePath.app.dealsdiscountpage1} element ={< DealsDiscountPage />} />

          </Route>

          <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default RouteConfig;