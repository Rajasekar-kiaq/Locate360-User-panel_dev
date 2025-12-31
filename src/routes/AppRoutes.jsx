import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import { RestaurantDetailingPage } from "@/pages/Service Management/Restaurant/RestaurantDetailingPage";
import FlightTicketInfo from "@/pages/Bookings/Flight_booking/FlightTicketInfo";
import FlightAvailable from "@/pages/Bookings/Flight_booking/FlightAvailable";
import PassengerDetails from "@/pages/Bookings/Flight_booking/PassengerDetails";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route
          path="Restaurantdetailingpage"
          element={<RestaurantDetailingPage />}
        />
      </Route>
      <Route path="/flightticketinfo" element={<FlightTicketInfo />} />
      <Route path="/flightticketinfo/flightavailable" element={<FlightAvailable />} />
      <Route path="/flightticketinfo/flightavailable/passengerdetails" element={<PassengerDetails />} />
      {/* <Route path="*" element={<Navigate to="/dashboard" />} /> */}
    </Routes>
  );
};

export default AppRoutes;
