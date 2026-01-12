import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/app/Dashboard/Dashboard";
import { RestaurantDetailingPage } from "@/componennts/Restaurant/RestaurantDetailingPage";
import FlightTicketInfo from "@/componennts/Flight_booking/FlightTicketInfo";
import FlightAvailable from "@/componennts/Flight_booking/FlightAvailable";
import PassengerDetails from "@/componennts/Flight_booking/PassengerDetails";
import { routerPath } from "./routerPath";
import { ElectricityCard } from "@/componennts/ElectricityBilling/Components/ElectricityCard";
import { ElectricityBillDetails } from "@/componennts/ElectricityBilling/Components/ElectricityBillDetails";

const RouteConfig = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route
          path={routerPath.app.Restaurantdetailingpage}
          element={<RestaurantDetailingPage />}
        />
        <Route path={routerPath.app.ElectricityCard} element={<ElectricityCard/>}/>
        <Route path={routerPath.app.ElectricityBillDetails} element={<ElectricityBillDetails/>}/>
        <Route path={routerPath.app.FlightTicketInfo} element={<FlightTicketInfo/>}/>
        <Route path={routerPath.app.FlightAvailable} element={<FlightAvailable/>}/>
        <Route path={routerPath.app.PassengerDetails} element={<PassengerDetails/>}/>
      </Route>

      {/* <Route path="*" element={<Navigate to="/dashboard" />} /> */}
    </Routes>
  );
};

export default RouteConfig;
