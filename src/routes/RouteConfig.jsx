import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import {routePath} from "./routePath.js"
import { lazy,Suspense } from 'react';
const BillTravel = lazy(() => import('@/pages/app/Billdetails&travelbooking/BillTravel'));
const Enquirey3 = lazy(() => import('@/components/RestaurantCategory/Enquirey'));
const BookingConfirmed = lazy(() => import('@/components/Flight_booking/BookingConfirmed'));
const HotelInfo = lazy(() => import('@/components/HotelBooking/HotelInfo'));
const HotelAvailable = lazy(() => import('@/components/HotelBooking/HotelAvailable'));
const BookingDetails = lazy(() => import('@/components/HotelBooking/BookingDetails'));
const BookingConfirm = lazy(() => import('@/components/HotelBooking/BookingConfirm'));
const BusBookingInfo = lazy(() => import('@/components/BusBooking/BusBookingInfo'));
const BusAvailable = lazy(() => import('@/components/BusBooking/BusAvailable'));
const BusPassengerDetails = lazy(() => import('@/components/BusBooking/BusPassengerDetails'));
const BusBookingConfirm = lazy(() => import('@/components/BusBooking/BusBookingConfirm'));
const HeroSection = lazy(()=> import('@/components/MainPage/HeroSection'));
const Error = lazy(()=> import('@/pages/app/Error/Error'));
const SelectShowPage = lazy(()=> import('@/pages/app/Bookings/Movie/SelectShowPage/SelectShowPage'));
const SearchPage = lazy(()=> import('@/pages/app/Service Management/SearchPage/SearchPage'));
const DealsDiscountPage2 = lazy(()=> import('@/pages/app/Deals&Discounts/Deals&Discountpage2'));
const DealsDiscountPage = lazy(()=> import('@/pages/app/Deals&Discounts/Deals&Discountpage'));
const FoodDrinksPage = lazy(()=> import('@/pages/app/Bookings/Movie/MovieBookingPage/Food&DrinksPage.jsx'));
const MoviePaymentMethod = lazy(() => import("@/pages/app/Bookings/Movie/MovieBookingPage/MoviePaymentMethod.jsx"))
const BillsRecharge = lazy(() => import("@/pages/app/Recharge&Billings/DTHRecharge/BillsRecharge.jsx"))
const PaymentMethod = lazy(() => import("@/components/Bills&Recharge/PaymentMethod.jsx"))
const PaymentSuccess = lazy(() => import("@/components/Bills&Recharge/PaymentSuccess.jsx"))
const FromOurBlog = lazy(()=> import("@/pages/app/Blog/FromOurBlog/FromOurBlog"));
const PlacesOverviewPage = lazy(()=> import("@/pages/app/Explore Places/Placesoverviewpage/PlacesOverviewPage"));
const LoginPage = lazy(()=> import("@/pages/auth/Login/LoginPage"));
const VerifyOTP = lazy(()=> import("@/pages/auth/Login/VerifyOTP"));
const FromOurBlogDetails = lazy(()=> import('@/pages/app/Blog/FromOurBlog/FromOurBlogDetails'));                               
const FlightTicketBookingCard = lazy(()=> import('@/pages/app/Bookings/FlightTicketsBooking/FlightTicketBookingCard'));
const AppLayout = lazy(()=> import('../layout/AppLayout'));
const AuthLayout = lazy(()=> import('../layout/AuthLayout'));
const Dashboard = lazy(()=> import('../pages/app/Dashboard/Dashboard'));
const Call = lazy(()=> import('@/components/RestarentServiceCategory/Call'));
const RestaurantsServiceCategory = lazy(()=> import('@/pages/app/Service Management/RestaurantsServiceCategory/RestaurantsServiceCategory'));
const SeeAvailability = lazy(()=> import('@/components/RestarentServiceCategory/SeeAvailability'));
const PasswordSetting = lazy(()=> import('@/pages/auth/Profile/PasswordSettings/PasswordSetting'));
const SavedBusiness = lazy(()=> import('@/pages/app/Service Management/SavedBusiness/SavedBusiness'));
const SignupPage = lazy(()=> import('@/pages/auth/SignupPage'));
const Restuarant = lazy(()=> import('../pages/app/Service Management/Restuarant Category/RestuarantOverView'));
const MyEnquiries = lazy(()=> import('../components/RestaurantCategory/MyEnquiries'));
const RestaurantDetailingView = lazy(()=> import('../pages/app/Service Management/Restuarant Category/RestaurantDetailingView'));
const Overview = lazy(()=> import("../components/RestaurantCategory/OverView.jsx"));
const RestaurantDetailingPage = lazy(()=> import("@/pages/app/Service Management/Restaurant/RestaurantDetailingPage"));
const FlightTicketInfo = lazy(()=> import("@/components/Flight_booking/FlightTicketInfo"));
const FlightAvailable = lazy(()=> import("@/components/Flight_booking/FlightAvailable"));
const PassengerDetails = lazy(()=> import("@/components/Flight_booking/PassengerDetails"));
const ElectricityCard = lazy(()=> import("@/components/ElectricityBilling/ElectricityCard"));
const  ElectricityBillDetails  = lazy(()=> import("@/components/ElectricityBilling/ElectricityBillDetails"));
const Flight = lazy(()=> import("@/pages/app/Bookings/FlightTicketsBooking/Mydeen-FlightTicketBookingCard"));
const ServiceCategories = lazy(()=> import("@/pages/app/Service Management/ServiceCategories/ServiceCategories"));
const SelectedSeatsComp = lazy(()=> import("@/pages/app/Bookings/Movie/SelectSeatPage.jsx"));
const ReviewsProfile = lazy(()=> import("@/pages/app/Profile/ReviewsPage.jsx"));
const SavedProfile = lazy(()=> import("@/pages/app/Profile/Savedpage.jsx"));
const SettingsReview = lazy(()=> import("@/pages/app/Profile/SettingsPage.jsx"));
const MoveListsComp = lazy(()=> import("@/pages/app/Bookings/Movie/MovieListPage.jsx"));
const AllServicesCategoryComp = lazy(()=> import("@/pages/app/Service Management/All-Services-Category/AllServicesCategoryPage.jsx"));

const Profile = lazy(() => import("@/pages/app/Profile/ProfilePage.jsx"));


const RouteConfig = () => {
  return (
    <Suspense fallback = {<div> Loading....</div>}>
    <Routes>
      <Route path={routePath.app.applayout} element={<AppLayout />}>
        <Route index element={<Navigate to="/loginpage" />} />
        <Route path={routePath.app.dashboard} element={<Dashboard />} />
        <Route path={routePath.app.selectshowpage} element={<SelectShowPage />} />
        <Route path={routePath.app.searchpage} element={<SearchPage />} />
        <Route path={routePath.app.dealsdiscountpage2} element={<DealsDiscountPage2 />} />
        <Route path={routePath.app.dealsdiscountpage1} element={<DealsDiscountPage />} />
        <Route path={routePath.app.fooddrinks} element={<FoodDrinksPage />} />
        <Route path={routePath.app.moviepayment} element={<MoviePaymentMethod />} />
         <Route path={routePath.app.billsrecharge} element={<BillsRecharge />} />
        <Route path={routePath.app.paymentmethod} element={<PaymentMethod />} />
        <Route path={routePath.app.paymentsuccess} element={<PaymentSuccess />} />
        <Route path={routePath.app.fromourblog} element={<FromOurBlog />} />
        <Route path={routePath.app.blog} element={<FromOurBlogDetails />} />
        <Route path={routePath.app.placesoverview} element={<PlacesOverviewPage />} />
        <Route path={routePath.app.flightbooking} element={<FlightTicketBookingCard/>} />
        <Route path={routePath.app.error} element={<Error/>} />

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
        <Route path={routePath.app.grandpalace} element={<RestaurantDetailingView/>}/>
        <Route path={routePath.app.savedbusiness} element={<SavedBusiness/>}/>
        <Route path={routePath.app.Restaurantdetailingview} element={<RestaurantDetailingView />} />
        <Route path={routePath.app.ElectricityCard} element={<ElectricityCard/>}/>
        <Route path={routePath.app.ElectricityBillDetails} element={<ElectricityBillDetails/>}/>
        <Route path={routePath.app.FlightTicketInfo} element={<FlightTicketInfo/>}/>
        <Route path={routePath.app.FlightAvailable} element={<FlightAvailable/>}/>
        <Route path={routePath.app.PassengerDetails} element={<PassengerDetails/>}/>
        <Route path={routePath.app.BookingConfirmed} element={<BookingConfirmed/>}/>
        <Route path={routePath.app.flightBookingCard} element={<Flight />} />
        <Route path={routePath.app.serviceCategories} element={<ServiceCategories />} />
        <Route path={routePath.app.selectedseats} element={<SelectedSeatsComp />}/>
        <Route path={routePath.app.profile} element={<Profile />} />
        <Route path={routePath.app.movieslists} element={<MoveListsComp />} />
        <Route path={routePath.app.allservices} element={<AllServicesCategoryComp />}/>
        <Route path={routePath.app.billdetailstravelbooking} element={<BillTravel/>}/>

        <Route path={routePath.app.movie} element={<SelectShowPage/>}/>
        <Route path={routePath.app.enquirey} element={<Enquirey3/>}/>
        <Route path={routePath.app.HotelInfo} element={<HotelInfo/>}/>
        <Route path={routePath.app.BookingConfirm} element={<BookingConfirm/>}/>
        <Route path={routePath.app.BusPassengerDetails} element={<BusPassengerDetails/>}/>
        <Route path={routePath.app.BusBookingConfirm} element={<BusBookingConfirm/>}/>
        <Route path={routePath.app.HotelAvailable} element={<HotelAvailable/>}/>
        <Route path={routePath.app.BookingDetails} element={<BookingDetails/>}/>
        
        <Route path={routePath.app.BusBookingInfo} element={<BusBookingInfo/>}/>
        <Route path={routePath.app.BusAvailable} element={<BusAvailable/>}/>
        
        
      </Route>
      <Route path={routePath.auth.authlayout} element={<AuthLayout/>}>
        <Route path={routePath.auth.register} element={<SignupPage/>}/>
        <Route path={routePath.auth.passwordupdate} element={<PasswordSetting/>}/>
        <Route path={routePath.auth.loginpage} element={<LoginPage />} />
        <Route path={routePath.auth.verifyotp} element={<VerifyOTP />} />
        <Route path={routePath.app.herosection} element={<HeroSection/>} />
        
        
      </Route>
      {/* <Route path="*" element={<Navigate to="/error" />} /> */}
    </Routes>
    </Suspense>
  )
}

export default RouteConfig;

