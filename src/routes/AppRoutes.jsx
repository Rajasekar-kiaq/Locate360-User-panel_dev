import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import ServiceCategories from "../pages/Service Management/ServiceCategories";

import Flight from "../pages/Bookings/flightticketbooking/FlightTicketBookingCard";

const AppRoutes = () => {
  return (
    <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
               <Route path="/service-categories" element={<ServiceCategories />} />
              
         <Route path="/flight-booking" element={<Flight />} />
        
          </Route>
          

          <Route path="*" element={<Navigate to="/dashboard" />} />
           
    </Routes>
  )
}

export default AppRoutes