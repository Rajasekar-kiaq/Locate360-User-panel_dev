import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from '../layout/AppLayout'
import AuthLayout from '../layout/AuthLayout'
import Dashboard from '../pages/App/Dashboard/Dashboard'
import Call from '@/components/RestarentServiceCategory/Call'
import RestaurantsServiceCategory from '@/pages/App/Service Management/RestaurantsServiceCategory/RestaurantsServiceCategory'
import SeeAvailability from '@/components/RestarentServiceCategory/SeeAvailability'
import PasswordSetting from '@/pages/Auth/Profile/PasswordSettings/PasswordSetting'
import SavedBusiness from '@/pages/App/Service Management/SavedBusiness/SavedBusiness'
import SignupPage from '@/pages/Auth/SignupPage'
import LoginPage from '@/pages/Auth/LoginPage'
import { routePath } from './routePath'
import Restuarant from '../pages/App/Service Management/Restuarant Category/RestuarantOverView'
import MyEnquiries from '../components/RestaurantCategory/MyEnquiries'
import RestaurantDetailingView from '../pages/App/Service Management/Restuarant Category/RestaurantDetailingView'
import Overview from "../components/RestaurantCategory/OverView.jsx"
import { RestaurantDetailingPage } from "@/pages/App/Service Management/Restaurant/RestaurantDetailingPage";
import FlightTicketInfo from "@/components/Flight_booking/FlightTicketInfo";
import FlightAvailable from "@/components/Flight_booking/FlightAvailable";
import PassengerDetails from "@/components/Flight_booking/PassengerDetails";
import { ElectricityCard } from "@/components/ElectricityBilling/ElectricityCard";
import { ElectricityBillDetails } from "@/components/ElectricityBilling/ElectricityBillDetails";

const RouteConfig = () => {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path={routePath.app.dashboard} element={<Dashboard />} />
        <Route path={routePath.app.restaurant} element={<Restuarant />} />
        <Route path={routePath.app.SeeAvailability} element={<SeeAvailability />} />
        <Route path={routePath.app.call} element={<Call />} />
        <Route path={routePath.app.myEnquiries} element={<MyEnquiries />} />
        <Route path={routePath.app.restaurantDetailingView} element={<RestaurantDetailingView />} />
        <Route path={routePath.app.overView} element={<Overview/>}/>
        <Route path={routePath.app.dashboard} element={<Dashboard />} />
        <Route path={routePath.app.restaurentservicecategory} element={<RestaurantsServiceCategory/>}/>
        <Route path={`${routePath.app.restaurentservicecategory}/availability`} element={<SeeAvailability/>}/>
        <Route path={`${routePath.app.restaurentservicecategory}/call/:id`} element={<Call/>}/>
        <Route path={`${routePath.app.restaurentservicecategory}/:index`} element={<Call/>}/>
        <Route path={routePath.app.savedbusiness} element={<SavedBusiness/>}/>
        <Route path={routePath.app.Restaurantdetailingpage} element={<RestaurantDetailingPage />} />
        <Route path={routePath.app.ElectricityCard} element={<ElectricityCard/>}/>
        <Route path={routePath.app.ElectricityBillDetails} element={<ElectricityBillDetails/>}/>
        <Route path={routePath.app.FlightTicketInfo} element={<FlightTicketInfo/>}/>
        <Route path={routePath.app.FlightAvailable} element={<FlightAvailable/>}/>
        <Route path={routePath.app.PassengerDetails} element={<PassengerDetails/>}/>
      </Route>
      <Route path='/' element={<AuthLayout/>}>
        <Route path={routePath.auth.register} element={<SignupPage/>}/>
        <Route path={routePath.auth.passwordupdate} element={<PasswordSetting/>}/>
        <Route path={routePath.auth.login} element={<LoginPage/>}/>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default RouteConfig  
