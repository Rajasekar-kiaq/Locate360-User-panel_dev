import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import FoodDrinksPage from "@/pages/Bookings/Movie/MovieBookingPage/Food&DrinksPage";;
import DthBillDetails from "@/pages/Recharge&Billings/DTHRecharge/DthBillDetails";
import DthCard from "@/pages/Recharge&Billings/DTHRecharge/DthCard";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="/foodDrinks" element={<FoodDrinksPage />} />
        <Route path="/dthCard" element={<DthCard />} />
        <Route path="/billDetails" element={<DthBillDetails />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default AppRoutes;
