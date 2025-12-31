import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import Restuarant from '@/pages/Service Management/Restuarant Category/RestuarantOverView'
import { SeeAvailability } from '@/pages/Service Management/Restuarant Category/components/SeeAvailability'
import Call from '@/pages/Service Management/Restuarant Category/components/Call'
import OverViewPages from '@/pages/Service Management/Restuarant Category/components/OverViewPages'
import Hotels from '@/pages/Service Management/Restuarant Category/components/Hotels'
import HeroBannerSection from '@/pages/Service Management/Restuarant Category/components/HeroBannerSection'
import MyEnquiries from '@/pages/Service Management/Restuarant Category/components/MyEnquiries'
import RestaurantDetailingView from '@/pages/Service Management/Restuarant Category/RestaurantDetailingView'
const AppRoutes = () => {
  return (
    <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            
            <Route path='/restaurant' element={<Restuarant/>}/>
               <Route path='/seeAvailability' element={<SeeAvailability/>}/>
               <Route path='/call' element={<Call/>}/>
             <Route path='/myEnquiries' element={<MyEnquiries/>}/>
             <Route path='/restaurantDetailing/:id' element={<RestaurantDetailingView/>}/>
             
          </Route>
           <Route path="*" element={<Navigate to="/dashboard" />} /> 

           
    </Routes>
  )
}

export default AppRoutes