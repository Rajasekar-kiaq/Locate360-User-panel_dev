import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { routePath } from "./routePath.js"
import { lazy, Suspense } from 'react';
import { RiLoader5Line } from "react-icons/ri";

const BillTravel = lazy(() => import('@/pages/app/bill_details_travel_booking/BillTravel.jsx'));
const Enquirey3 = lazy(() => import('@/components/restaurant_category/Enquirey.jsx'));
const ComingSoon = lazy(() => import('@/components/comingSoon/ComingSoon'));
const HeroSection = lazy(() => import('@/components/main_page/HeroSection.jsx'));
const BookingPage = lazy(() => import('@/components/booking/BookingPage.jsx'));
const AvailableBooking = lazy(() => import('@/components/booking/AvailableBooking.jsx'));
const ConfirmBooking = lazy(() => import('@/components/booking/ConfirmBooking.jsx'));
const PassengerDetails = lazy(() => import("@/components/booking/PassengerDetails.jsx"));
const Error = lazy(() => import('@/pages/app/error/Error.jsx'));
const SelectShowPage = lazy(() => import('@/pages/app/bookings/movie/select_show_page/SelectShowPage.jsx'));
const SearchPage = lazy(() => import('@/pages/app/service_management/search_page/SearchPage.jsx'));
const DealsDiscountPage2 = lazy(() => import('@/pages/app/deals_discounts/Deals&Discountpage2.jsx'));
const DealsDiscountPage = lazy(() => import('@/pages/app/deals_discounts/Deals&Discountpage.jsx'));
const FoodDrinksPage = lazy(() => import('@/pages/app/bookings/movie/movie_booking_page/Food&DrinksPage.jsx'));
const MoviePaymentMethod = lazy(() => import("@/pages/app/bookings/movie/movie_booking_page/MoviePaymentMethod.jsx"))
const BillsRecharge = lazy(() => import("@/pages/app/recharge_billings/BillsRecharge.jsx"))
const PaymentMethod = lazy(() => import('@/pages/app/recharge_billings/PaymentMethod.jsx'))
const PaymentSuccess = lazy(() => import('@/pages/app/recharge_billings/PaymentSuccess.jsx'))
const FromOurBlog = lazy(() => import("@/pages/app/blog/FromOurBlog.jsx"));
const PlacesOverviewPage = lazy(() => import("@/pages/app/explore_places/places_overview_page/PlacesOverviewPage.jsx"));
const LoginPage = lazy(() => import("@/pages/auth/login/LoginPage.jsx"));
const FromOurBlogDetails = lazy(() => import('@/pages/app/blog/FromOurBlogDetails.jsx'));
const FlightTicketBookingCard = lazy(() => import('@/pages/app/bookings/flight_tickets_booking/FlightTicketBookingCard.jsx'));
const AppLayout = lazy(() => import('../layout/AppLayout'));
const AuthLayout = lazy(() => import('../layout/AuthLayout'));
const Dashboard = lazy(() => import('../pages/app/dashboard/Dashboard.jsx'));
const Call = lazy(() => import('@/components/restaurant_service_category/Call.jsx'));
const RestaurantsServiceCategory = lazy(() => import('@/pages/app/service_management/restaurants_service_category/RestaurantsServiceCategory.jsx'));
const SeeAvailability = lazy(() => import('@/components/restaurant_service_category/SeeAvailability.jsx'));
const PasswordSetting = lazy(() => import('@/pages/auth/profile/password_settings/PasswordSetting.jsx'));
const SavedBusiness = lazy(() => import('@/pages/app/service_management/saved_business/SavedBusiness.jsx'));
const SignupPage = lazy(() => import('@/pages/auth/login/SignupPage.jsx'));
const Restuarant = lazy(() => import('../pages/app/service_management/restuarant_category/RestuarantOverView.jsx'));
const MyEnquiries = lazy(() => import('../components/restaurant_category/MyEnquiries.jsx'));
const RestaurantDetailingView = lazy(() => import('../pages/app/service_management/restuarant_category/RestaurantDetailingView.jsx'));
const Overview = lazy(() => import("../components/restaurant_category/OverView.jsx"));
const RestaurantDetailingPage = lazy(() => import("@/pages/app/service_management/restaurant/RestaurantDetailingPage.jsx"));
const ElectricityCard = lazy(() => import("@/components/electricity_billing/ElectricityCard.jsx"));
const ElectricityBillDetails = lazy(() => import("@/components/electricity_billing/ElectricityBillDetails.jsx"));
const Flight = lazy(() => import("@/pages/app/bookings/flight_tickets_booking/Mydeen-FlightTicketBookingCard.jsx"));
const ServiceCategories = lazy(() => import("@/pages/app/service_management/service_categories/ServiceCategories.jsx"));
const SelectedSeatsComp = lazy(() => import("@/pages/app/bookings/movie/SelectSeatPage.jsx"));
const ReviewsProfile = lazy(() => import("@/pages/app/profile/ReviewsPage.jsx"));
const SavedProfile = lazy(() => import("@/pages/app/profile/Savedpage.jsx"));
const SettingsReview = lazy(() => import("@/pages/app/profile/SettingsPage.jsx"));
const MoveListsComp = lazy(() => import("@/pages/app/bookings/movie/MovieListPage.jsx"));
const AllServicesCategoryComp = lazy(() => import("@/pages/app/service_management/all_services_category/AllServicesCategoryPage.jsx"));
const Profile = lazy(() => import("@/pages/app/profile/ProfilePage.jsx"));
import ScrollTop from '@/components/scroll_top/ScrollTop.jsx';
import { Account } from '@/pages/auth/login/Account.jsx';

const RouteConfig = () => {
  return (

    <Suspense fallback={<div className=' min-h-screen flex justify-center items-center text-3xl gap-2'> <RiLoader5Line className="mt-1 animate-spin"/>  Loading....</div>}>
      <ScrollTop/>
      <Routes>
        <Route path={routePath.app.applayout} element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" />} />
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
          <Route path={routePath.app.flightbooking} element={<FlightTicketBookingCard />} />
          <Route path={routePath.app.error} element={<Error />} />
          <Route path={routePath.app.restaurant} element={<Restuarant />} />
          <Route path={routePath.app.SeeAvailability} element={<SeeAvailability />} />
          <Route path={routePath.app.call} element={<Call />} />
          <Route path={routePath.app.myEnquiries} element={<MyEnquiries />} />
          <Route path={routePath.app.restaurantDetailingView} element={<RestaurantDetailingView />} />
          <Route path={routePath.app.overView} element={<Overview />} />
          <Route path={routePath.app.dashboard} element={<Dashboard />} />
          <Route path={routePath.app.restaurentservicecategory} element={<RestaurantsServiceCategory />} />
          <Route path={`${routePath.app.restaurentservicecategory}/availability`} element={<SeeAvailability />} />
          <Route path={`${routePath.app.restaurentservicecategory}/call/:id`} element={<Call />} />
          <Route path={routePath.app.grandpalace} element={<RestaurantDetailingView />} />
          <Route path={routePath.app.savedbusiness} element={<SavedBusiness />} />
          <Route path={routePath.app.Restaurantdetailingview} element={<RestaurantDetailingView />} />
          <Route path={routePath.app.ElectricityCard} element={<ElectricityCard />} />
          <Route path={routePath.app.ElectricityBillDetails} element={<ElectricityBillDetails />} />
          <Route path={routePath.app.flightBookingCard} element={<Flight />} />
          <Route path={routePath.app.serviceCategories} element={<ServiceCategories />} />
          <Route path={routePath.app.selectedseats} element={<SelectedSeatsComp />} />
          <Route path={routePath.app.profile} element={<Profile />} />
          <Route path={routePath.app.movieslists} element={<MoveListsComp />} />
          <Route path={routePath.app.allservices} element={<AllServicesCategoryComp />} />
          <Route path={routePath.app.billdetailstravelbooking} element={<BillTravel />} />

          <Route path={routePath.app.movie} element={<SelectShowPage />} />
          <Route path={routePath.app.enquirey} element={<Enquirey3 />} />
          <Route path={routePath.app.comingsoon} element={<ComingSoon />} />
          <Route path={routePath.app.BookingPage} element={<BookingPage />} />
          <Route path={routePath.app.AvailableBooking} element={<AvailableBooking />} />
          <Route path={routePath.app.PassengerDetails} element={<PassengerDetails />} />
          <Route path={routePath.app.ConfirmBooking} element={<ConfirmBooking />} />
          {/* <Route path={routePath.app.PaymentSelectionBooking} element={<PaymentSelectionBooking />} /> */}
          {/* <Route path={routePath.app.ViewTicket} element={<ViewTicket />} /> */}
          

        </Route>
        <Route path={routePath.auth.authlayout} element={<AuthLayout />}>
          <Route path={routePath.auth.register} element={<SignupPage />} />
          <Route path={routePath.auth.passwordupdate} element={<PasswordSetting />} />
          <Route path={routePath.auth.loginpage} element={<LoginPage />} />
          <Route path={routePath.app.herosection} element={<HeroSection />} />
          <Route path={routePath.auth.account} element={<Account/>} />

        </Route>
        <Route path="*" element={<Navigate to="/comingsoon" />} />
      </Routes>
    </Suspense>
  )
}

export default RouteConfig;

