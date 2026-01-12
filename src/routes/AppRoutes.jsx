<<<<<<< HEAD
import React from "react";
import RouteConfig from "./RouteConfig";

const AppRoutes = () =>{

    return(
      <div>
        <RouteConfig />
      </div>
    )

}
=======
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import FromOurBlog from "@/pages/Blog/FromOurBlog/FromOurBlog";
import FromOurBlogDetails from "@/pages/Blog/FromOurBlog/FromOurBlogDetails";
import PlacesOverviewPage from "@/pages/Explore Places/Placesoverviewpage/PlacesOverviewPage";
import LoginPage from "@/pages/Auth/Login/Loginpage";
import VerifyOTP from "@/pages/Auth/Login/verifyOTP";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="/fromourblog" element={<FromOurBlog />} />
        <Route path="/blog/:id" element={<FromOurBlogDetails />} /> 
        <Route path="/placesoverview" element={<PlacesOverviewPage />} />
        <Route path="/loginpage" element={<LoginPage/>} />
        <Route path="/verifyotp" element={<VerifyOTP/>} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};
>>>>>>> da07b37c196ef0b8a0dca8d7eba9066e6453e16a

export default AppRoutes;
