import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import FromOurBlogDetails from './pages/Blog/FromOurBlog/FromOurBlogDetails'
import PlacesOverviewPage from './pages/Explore Places/Placesoverviewpage/PlacesOverviewPage'
import FromOurBlog from './pages/Blog/FromOurBlog/FromOurBlog'
import FlightTicketBookingCard from './pages/Bookings/FlightTicketsBooking/Component/FlightTicketBookingCard'
import Card from './pages/Blog/FromOurBlog/Card'
import LoginPage from '@/pages/Auth/Login/LoginPage'



function App() {

  return (
    <>
      <BrowserRouter>
					<AppRoutes />
          {/* <LoginPage/> */}
          
			</BrowserRouter>
    </>
  )
}

export default App
