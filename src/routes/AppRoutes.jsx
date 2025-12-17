import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import SelectShowPage from '@pages/Bookings/Movie/SelectShowPage/SelectShowPage'
import SearchPage from '@pages/Service Management/SearchPage/SearchPage'

const AppRoutes = () => {
  return (
    <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="/selectshowpage" element ={<SelectShowPage/>} />
            <Route path="/searchpage" element = {<SearchPage />} />

          </Route>

          <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default AppRoutes