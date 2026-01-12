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
import { routePath } from './routePath'
import Restuarant from '../pages/App/Service Management/Restuarant Category/RestuarantOverView'
import MyEnquiries from '../components/RestaurantCategory/MyEnquiries'
import RestaurantDetailingView from '../pages/App/Service Management/Restuarant Category/RestaurantDetailingView'
import Overview from "../components/RestaurantCategory/OverView.jsx"
import { RestaurantDetailingPage } from "@/pages/App/Service Management/Restaurant/RestaurantDetailingPage";
import FlightTicketInfo from "@/componennts/Flight_booking/FlightTicketInfo";
import FlightAvailable from "@/componennts/Flight_booking/FlightAvailable";
import PassengerDetails from "@/componennts/Flight_booking/PassengerDetails";
import { ElectricityCard } from "@/componennts/ElectricityBilling/ElectricityCard";
import { ElectricityBillDetails } from "@/componennts/ElectricityBilling/ElectricityBillDetails";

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
            <Route path={routePath.app.dashboard} element={<Dashboard />} />
            <Route path={routePath.app.restaurentservicecategory} element={<RestaurantsServiceCategory/>}/>
            <Route path={`${routePath.app.restaurentservicecategory}/availability`} element={<SeeAvailability/>}/>
            <Route path={`${routePath.app.restaurentservicecategory}/call/:id`} element={<Call/>}/>
            <Route path={`${routePath.app.restaurentservicecategory}/:index`} element={<Call/>}/>
            <Route path={routePath.auth.passwordupdate} element={<PasswordSetting/>}/>
            <Route path={routePath.app.savedbusiness} element={<SavedBusiness/>}/>
            <Route path={routePath.auth.login} element={<LoginPage/>}/>
            <Route path={routePath.app.Restaurantdetailingpage} element={<RestaurantDetailingPage />} />
        <Route path={routePath.app.ElectricityCard} element={<ElectricityCard/>}/>
        <Route path={routePath.app.ElectricityBillDetails} element={<ElectricityBillDetails/>}/>
        <Route path={routePath.app.FlightTicketInfo} element={<FlightTicketInfo/>}/>
        <Route path={routePath.app.FlightAvailable} element={<FlightAvailable/>}/>
        <Route path={routePath.app.PassengerDetails} element={<PassengerDetails/>}/>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" />} />
        <Route path={routePath.auth.register} element={<SignupPage/>}/>
    </Routes>
  )
}

export default RouteConfig  



// import { Navigate, Route, Routes } from 'react-router-dom'
// import MainLayout from '../layout/MainLayout'
// import Dashboard from '../pages/app/Dashboard/Dashboard'
// import Call from '@/components/RestarentServiceCategory/Call'
// import RestaurantsServiceCategory from '@/pages/app/Service Management/RestaurantsServiceCategory/RestaurantsServiceCategory'
// import SeeAvailability from '@/components/RestarentServiceCategory/SeeAvailability'
// import PasswordSetting from '@/pages/Auth/Profile/PasswordSettings/PasswordSetting'
// import SavedBusiness from '@/pages/app/Service Management/SavedBusiness/SavedBusiness'
// import SignupPage from '@/pages/Auth/SignupPage'
// import LoginPage from '@/pages/Auth/LoginPage'
// import { routePath } from './routePath'
// import Restuarant from '../pages/app/Service Management/Restuarant Category/RestuarantOverView'
// import MyEnquiries from '../components/RestaurantCategory/MyEnquiries'
// import RestaurantDetailingView from '../pages/app/Service Management/Restuarant Category/RestaurantDetailingView'
// import Overview from "../components/RestaurantCategory/OverView.jsx"
// import { RestaurantDetailingPage } from "@/pages/app/Service Management/Restaurant/RestaurantDetailingPage";
// import FlightTicketInfo from "@/componennts/Flight_booking/FlightTicketInfo";
// import FlightAvailable from "@/componennts/Flight_booking/FlightAvailable";
// import PassengerDetails from "@/componennts/Flight_booking/PassengerDetails";
// import { ElectricityCard } from "@/componennts/ElectricityBilling/ElectricityCard";
// import { ElectricityBillDetails } from "@/componennts/ElectricityBilling/ElectricityBillDetails";

// const RouteConfig = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<MainLayout />}>
//         <Route index element={<Navigate to="/dashboard" />} />
//         <Route path="dashboard" element={<Dashboard />} />
//         <Route path={routePath.app.restaurant} element={<Restuarant />} />
//         <Route path={routePath.app.SeeAvailability} element={<SeeAvailability />} />
//         <Route path={routePath.app.call} element={<Call />} />
//         <Route path={routePath.app.myEnquiries} element={<MyEnquiries />} />
//         <Route path={routePath.app.restaurantDetailingView} element={<RestaurantDetailingView />} />
//          <Route path={routePath.app.overView} element={<Overview/>}/>
//             <Route path={routePath.app.dashboard} element={<Dashboard />} />
//             <Route path={routePath.app.restaurentservicecategory} element={<RestaurantsServiceCategory/>}/>
//             <Route path={`${routePath.app.restaurentservicecategory}/availability`} element={<SeeAvailability/>}/>
//             <Route path={`${routePath.app.restaurentservicecategory}/call/:id`} element={<Call/>}/>
//             <Route path={`${routePath.app.restaurentservicecategory}/:index`} element={<Call/>}/>
//             <Route path={routePath.auth.passwordupdate} element={<PasswordSetting/>}/>
//             <Route path={routePath.app.savedbusiness} element={<SavedBusiness/>}/>
//             <Route path={routePath.auth.login} element={<LoginPage/>}/>
//             <Route path={routePath.app.Restaurantdetailingpage} element={<RestaurantDetailingPage />} />
//         <Route path={routePath.app.ElectricityCard} element={<ElectricityCard/>}/>
//         <Route path={routePath.app.ElectricityBillDetails} element={<ElectricityBillDetails/>}/>
//         <Route path={routePath.app.FlightTicketInfo} element={<FlightTicketInfo/>}/>
//         <Route path={routePath.app.FlightAvailable} element={<FlightAvailable/>}/>
//         <Route path={routePath.app.PassengerDetails} element={<PassengerDetails/>}/>
//       </Route>
//       <Route path="*" element={<Navigate to="/dashboard" />} />
//         <Route path={routePath.auth.register} element={<SignupPage/>}/>
//     </Routes>
//   )
// }

// export default RouteConfig        





