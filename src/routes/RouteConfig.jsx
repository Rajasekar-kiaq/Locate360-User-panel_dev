import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../layout/AppLayout'
import Dashboard from '../pages/App/Dashboard/Dashboard'
import Restuarant from '../pages/App/Service Management/Restuarant Category/RestuarantOverView'
import { SeeAvailability } from '../components/RestaurantCategory/SeeAvailability'
import Call from '../components/RestaurantCategory/Call'
import MyEnquiries from '../components/RestaurantCategory/MyEnquiries'
import RestaurantDetailingView from '../pages/App/Service Management/Restuarant Category/RestaurantDetailingView'
import Overview from "../components/RestaurantCategory/OverView.jsx"
import routePath from './routePath'
const RouteConfig = () => {
  return (
    <Routes>
      <Route path={routePath.app.AppLayout} element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path={routePath.app.dashboard} element={<Dashboard />} />

        <Route path={routePath.app.restaurant} element={<Restuarant />} />
        <Route path={routePath.app.SeeAvailability} element={<SeeAvailability />} />
        <Route path={routePath.app.call} element={<Call />} />
        <Route path={routePath.app.myEnquiries} element={<MyEnquiries />} />
        <Route path={routePath.app.restaurantDetailingView} element={<RestaurantDetailingView />} />
         <Route path={routePath.app.overView} element={<Overview/>}/>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" />} />


    </Routes>
  )
}

export default RouteConfig        