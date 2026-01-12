import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '../pages/App/Dashboard/Dashboard'
import Call from '@/components/RestarentServiceCategory/Call'
import RestaurantsServiceCategory from '@/pages/App/Service Management/RestaurantsServiceCategory/RestaurantsServiceCategory'
import SeeAvailability from '@/components/RestarentServiceCategory/SeeAvailability'
import PasswordSetting from '@/pages/Auth/Profile/PasswordSettings/PasswordSetting'
import SavedBusiness from '@/pages/App/Service Management/SavedBusiness/SavedBusiness'
import SignupPage from '@/pages/Auth/SignupPage'
import LoginPage from '@/pages/Auth/LoginPage'
import { routePath } from './routerPath'
import Restuarant from '../pages/App/Service Management/Restuarant Category/RestuarantOverView'
import MyEnquiries from '../components/RestaurantCategory/MyEnquiries'
import RestaurantDetailingView from '../pages/App/Service Management/Restuarant Category/RestaurantDetailingView'
import Overview from "../components/RestaurantCategory/OverView.jsx"

const RouteConfig = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />

        <Route path={routePath.app.restaurant} element={<Restuarant />} />
        <Route path={routePath.app.SeeAvailability} element={<SeeAvailability />} />
        <Route path={routePath.app.call} element={<Call />} />
        <Route path={routePath.app.myEnquiries} element={<MyEnquiries />} />
        <Route path={routePath.app.restaurantDetailingView} element={<RestaurantDetailingView />} />
         <Route path={routePath.app.overView} element={<Overview/>}/>
         <Route index element={<Navigate to="/dashboard" />} />
            <Route path={routePath.app.dashboard} element={<Dashboard />} />
            <Route path={routePath.app.restaurentservicecategory} element={<RestaurantsServiceCategory/>}/>
            <Route path={`${routePath.app.restaurentservicecategory}/availability`} element={<SeeAvailability/>}/>
            <Route path={`${routePath.app.restaurentservicecategory}/call/:id`} element={<Call/>}/>
            <Route path={`${routePath.app.restaurentservicecategory}/:index`} element={<Call/>}/>
            <Route path={routePath.auth.passwordupdate} element={<PasswordSetting/>}/>
            <Route path={routePath.app.savedbusiness} element={<SavedBusiness/>}/>
            <Route path={routePath.auth.login} element={<LoginPage/>}/>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" />} />
        <Route path={routePath.auth.register} element={<SignupPage/>}/>
    </Routes>
  )
}

export default RouteConfig        