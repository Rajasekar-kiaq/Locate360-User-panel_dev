import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/app/Dashboard/Dashboard";
import { RestaurantDetailingPage } from "@/pages/app/Service Management/Restaurant/RestaurantDetailingPage";
import FlightTicketInfo from "@/componennts/Flight_booking/FlightTicketInfo";
import FlightAvailable from "@/componennts/Flight_booking/FlightAvailable";
import PassengerDetails from "@/componennts/Flight_booking/PassengerDetails";
import { routePath } from "./routePath";
import { ElectricityCard } from "@/componennts/ElectricityBilling/ElectricityCard";
import { ElectricityBillDetails } from "@/componennts/ElectricityBilling/ElectricityBillDetails";

const RouteConfig = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route
          path={routePath.app.Restaurantdetailingpage}
          element={<RestaurantDetailingPage />}
        />
        <Route path={routePath.app.ElectricityCard} element={<ElectricityCard/>}/>
        <Route path={routePath.app.ElectricityBillDetails} element={<ElectricityBillDetails/>}/>
        <Route path={routePath.app.FlightTicketInfo} element={<FlightTicketInfo/>}/>
        <Route path={routePath.app.FlightAvailable} element={<FlightAvailable/>}/>
        <Route path={routePath.app.PassengerDetails} element={<PassengerDetails/>}/>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
};

export default RouteConfig;
