import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'


const AppRoutes = () => {
  return (
    <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
             
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}

export default AppRoutes