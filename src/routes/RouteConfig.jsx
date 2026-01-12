import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { routePath } from "./routePath";
import MainLayout from "@/layout/MainLayout";
import Dashboard from "@/pages/Dashboard/Dashboard";
import FromOurBlog from "@/pages/Blog/FromOurBlog/FromOurBlog";
import FromOurBlogDetails from "@/pages/Blog/FromOurBlog/FromOurBlogDetails";
import PlacesOverviewPage from "@/pages/Explore Places/Placesoverviewpage/PlacesOverviewPage";
import LoginPage from "@/pages/Auth/Login/LoginPage";
import VerifyOTP from "@/pages/Auth/Login/VerifyOTP";
import FlightTicketBookingCard from "../pages/Bookings/FlightTicketsBooking/FlightTicketBookingCard";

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
