import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/layout/MainLayout";
import Dashboard from "@/pages/app/Dashboard/Dashboard.jsx";
import SelectedSeatsComp from "@/pages/app/Bookings/Movie/SelectSeatPage.jsx";
import MoveListsComp from "@/pages/app/Bookings/Movie/MovieListPage.jsx";
import AllServicesCategoryComp from "@/pages/app/Service Management/All-Services-Category/AllServicesCategoryPage.jsx";
import { routePath } from "./routePath.js";

import Profile from "@/pages/app/Profile/ProfilePage.jsx";


const RouteConfig = () => {
  return (
    <Routes>
      <Route path={routePath.app.mainlayout} element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path={routePath.app.dashboard} element={<Dashboard />} />
        <Route path={routePath.app.selectedseats} element={<SelectedSeatsComp />}/>
        <Route path={routePath.app.profile} element={<Profile />} />
        <Route path={routePath.app.movieslists} element={<MoveListsComp />} />
        <Route path={routePath.app.allservices} element={<AllServicesCategoryComp />}/>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default RouteConfig;
