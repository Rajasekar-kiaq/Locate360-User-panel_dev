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
import SelectShowPage from '@pages/App/Bookings/Movie/SelectShowPage/SelectShowPage'
import SearchPage from '@pages/App/Service Management/SearchPage/SearchPage'
import DealsDiscountPage2 from '@/pages/App/Deals&Discounts/Deals&Discountpage2'
import DealsDiscountPage from '@/pages/App/Deals&Discounts/Deals&Discountpage'
import FoodDrinksPage from '@/pages/App/Bookings/Movie/MovieBookingPage/Food&DrinksPage.jsx'
import DthCard from '@/pages/App/Recharge&Billings/DTHRecharge/DthCard'
import DthBillDetails from '@/pages/App/Recharge&Billings/DTHRecharge/DthBillDetails'
import FromOurBlog from "@/pages/App/Blog/FromOurBlog/FromOurBlog";
import PlacesOverviewPage from "@/pages/App/Explore Places/Placesoverviewpage/PlacesOverviewPage";
import LoginPage from "@/pages/Auth/Login/LoginPage";
import VerifyOTP from "@/pages/Auth/Login/VerifyOTP";
import FromOurBlogDetails from '@/pages/App/Blog/FromOurBlog/FromOurBlogDetails'
import FlightTicketBookingCard from '@/pages/App/Bookings/FlightTicketsBooking/FlightTicketBookingCard'

const RouteConfig = () => {
  return (
    <Routes>
      <Route path={routePath.app.applayout} element={<AppLayout />}>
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
        <Route path={routePath.app.selectshowpage} element={<SelectShowPage />} />
        <Route path={routePath.app.searchpage} element={<SearchPage />} />
        <Route path={routePath.app.dealsdiscountpage2} element={<DealsDiscountPage2 />} />
        <Route path={routePath.app.dealsdiscountpage1} element={< DealsDiscountPage />} />
        <Route path={routePath.app.fooddrinks} element={<FoodDrinksPage />} />
        <Route path={routePath.app.dthcard} element={<DthCard />} />
        <Route path={routePath.app.billdetails} element={<DthBillDetails />} />
        <Route path={routePath.app.fromourblog} element={<FromOurBlog />} />
        <Route path={routePath.app.blog} element={<FromOurBlogDetails />} />
        <Route path={routePath.app.placesoverview} element={<PlacesOverviewPage />} />
        <Route path={routePath.app.flightbooking} element={<FlightTicketBookingCard/>} />
      </Route>
      <Route path={routePath.auth.authlayout} element={<AuthLayout/>}>
        <Route path={routePath.auth.register} element={<SignupPage/>}/>
        <Route path={routePath.auth.passwordupdate} element={<PasswordSetting/>}/>
        <Route path={routePath.auth.loginpage} element={<LoginPage />} />
        <Route path={routePath.auth.verifyotp} element={<VerifyOTP />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default RouteConfig  
