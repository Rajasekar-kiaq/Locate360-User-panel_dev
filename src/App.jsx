import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import Profile from './pages/Profile/Booking&Overview/components/Profile'
import Dashboard from './pages/Profile/Booking&Overview/components/Dashboard'
import Bookings from './pages/Profile/Booking&Overview/Booking'
import Overview from './pages/Profile/Booking&Overview/Overview'
import Filters from './pages/RestuarantCategory/Components/Filter'
import HeroSection from './pages/RestuarantCategory/Components/HeroBanner'
import Restuarant from './pages/RestuarantCategory/RestuarantOverviewPage'
import AllBuisnessCard from './pages/RestuarantCategory/Components/AllBuisnessCard'

function App() {

  return (
    <>
      <BrowserRouter>
					{/* <AppRoutes /> */}
          <Restuarant/>
				
			</BrowserRouter>
      
    </>
  )
}

export default App
