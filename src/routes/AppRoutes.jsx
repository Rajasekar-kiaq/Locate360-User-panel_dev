import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import FromOurBlog from "@/pages/Blog/FromOurBlog/FromOurBlog";
import FromOurBlogDetails from "@/pages/Blog/FromOurBlogDetails/FromOurBlogDetails";
import PlacesOverviewPage from "@/pages/Explore Places/Placesoverviewpage/PlacesOverviewPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="/fromourblog" element={<FromOurBlog />} />
        <Route path="/blog/:id" element={<FromOurBlogDetails />} />
        <Route path="/placesoverview" element={<PlacesOverviewPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default AppRoutes;
