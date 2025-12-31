import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import Call from '@/pages/Service Management/RestaurantsServiceCategory/Components/Call'
import RestaurantsServiceCategory from '@/pages/Service Management/RestaurantsServiceCategory/RestaurantsServiceCategory'
import SeeAvailability from '@/pages/Service Management/RestaurantsServiceCategory/Components/SeeAvailability'
import PasswordSetting from '@/pages/Profile/PasswordSettings/PasswordSetting'
import SavedBusiness from '@/pages/Service Management/SavedBusiness/SavedBusiness'
import SignupPage from '@/pages/Auth/SignupPage'
import LoginPage from '@/pages/Auth/LoginPage'

const AppRoutes = () => {
  return (
    <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="/restaurentCategory" element={<RestaurantsServiceCategory/>}/>
            <Route path="/restaurentCategory/availability" element={<SeeAvailability/>}/>
            <Route path="/restaurentCategory/call/:id" element={<Call/>}/>
            <Route path='/restaurentCategory/:index' element={<Call/>}/>
            <Route path="/passwordupdate" element={<PasswordSetting/>}/>
            <Route path="/savedbusiness" element={<SavedBusiness/>}/>
            
            <Route path='/login' element={<LoginPage/>}/>

          </Route> 
          <Route path='/signup' element={<SignupPage/>}/>
          <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default AppRoutes