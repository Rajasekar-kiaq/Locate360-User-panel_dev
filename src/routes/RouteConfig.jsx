import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { routePath } from "./routePath";
import MainLayout from "@/layout/MainLayout";
import Dashboard from "@/pages/App/Dashboard/Dashboard";
import LoginPage from "@/pages/Auth/Login/LoginPage";
import VerifyOTP from "@/pages/Auth/Login/VerifyOTP";
import FromOurBlogDetails from "@/pages/App/Blog/FromOurBlog/FromOurBlogDetails";
import FromOurBlog from "@/pages/App/Blog/FromOurBlog/FromOurBlog";
import PlacesOverviewPage from "@/pages/App/Explore Places/Placesoverviewpage/PlacesOverviewPage";
import FlightTicketBookingCard from "@/pages/App/Bookings/FlightTicketsBooking/FlightTicketBookingCard";

const RouteConfig = () => {
  return (
    <div>
      <Routes>
        <Route path={routePath.app.mainlayout} element={<MainLayout />} />
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path={routePath.app.dashboard} element={<Dashboard />} />
        <Route path={routePath.app.fromourblog} element={<FromOurBlog />} />
        <Route path={routePath.app.blog} element={<FromOurBlogDetails />} />
        <Route path={routePath.app.placesoverview} element={<PlacesOverviewPage />} />
        <Route path={routePath.app.flightbooking} element={<FlightTicketBookingCard />} />

        <Route path={routePath.auth.loginpage} element={<LoginPage />} />
        <Route path={routePath.auth.verifyotp} element={<VerifyOTP />} />

        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </div>
  );
};

export default RouteConfig;
