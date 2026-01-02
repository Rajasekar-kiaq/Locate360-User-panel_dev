import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import Dashboard from '../pages/Dashboard/Dashboard'
import SelectedSeatsComp from '@/pages/Bookings/Movie/SelectSeatPage'
import ReviewsProfile from '@/pages/Profile/Reviews'
import SavedProfile from '@/pages/Profile/Saved'
import SettingsReview from '@/pages/Profile/Settings'
import MoveListsComp from '@/pages/Bookings/Movie/MovieListPage'
import AllServicesCategoryComp from '@/pages/Service Management/All-Services-Category/AllServicesCategoryPage'


const AppRoutes = () => {
  return (
    <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path= "SelectSeatPage" element={<SelectedSeatsComp/>}/>
            <Route path= "reviews" element={<ReviewsProfile/>}/>
            <Route path= "Saved" element={<SavedProfile/>}/>
            <Route path= "settings" element={<SettingsReview/>}/>   
            <Route path= "movieslists" element={<MoveListsComp/>}/>  
            <Route path= "allservices" element={<AllServicesCategoryComp/>}/>          


          </Route>

          <Route path="*" element={<Navigate to="/dashboard" />} />

    </Routes>
  )
}

export default AppRoutes