import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/layout/MainLayout";
import Dashboard from "@/pages/app/Dashboard/Dashboard.jsx";
import SelectedSeatsComp from "@/pages/app/Bookings/Movie/SelectSeatPage.jsx";
import ReviewsProfile from "@/pages/app/Profile/ReviewsPage.jsx";
import SavedProfile from "@/pages/app/Profile/Savedpage.jsx";
import SettingsReview from "@/pages/app/Profile/SettingsPage.jsx";
import MoveListsComp from "@/pages/app/Bookings/Movie/MovieListPage.jsx";
import AllServicesCategoryComp from "@/pages/Service Management/All-Services-Category/AllServicesCategoryPage";
import { routePath } from "./routePath.js";

const RouteConfig = () => {
  return (
    <Routes>
      <Route path={routePath.app.mainlayout} element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path={routePath.app.dashboard} element={<Dashboard />} />
        <Route
          path={routePath.app.selectedseats}
          element={<SelectedSeatsComp />}
        />
        <Route path={routePath.app.reviews} element={<ReviewsProfile />} />
        <Route path={routePath.app.saved} element={<SavedProfile />} />
        <Route path={routePath.app.settings} element={<SettingsReview />} />
        <Route path={routePath.app.movieslists} element={<MoveListsComp />} />
        <Route
          path={routePath.app.allservices}
          element={<AllServicesCategoryComp />}
        />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default RouteConfig;
