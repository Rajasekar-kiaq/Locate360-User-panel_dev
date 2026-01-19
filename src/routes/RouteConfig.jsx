import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import Flight from "@/pages/Bookings/app/FlightTicketBookingCard";
import ServiceCategories from "@/pages/Service Management/app/ServiceCategories";



const RouteConfig = () => {
  return (
    <Routes> 

           
         
      <Route path="/" element={<MainLayout />}>
      <Route index element={<Navigate to="/dashboard" />} />
      <Route path="dashboard" element={<Dashboard />} />

      <Route path="/flight-booking" element={<Flight />} />
     <Route path="/service-categories" element={<ServiceCategories />} />
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" />} />

      
    </Routes>
  )
}

export default RouteConfig