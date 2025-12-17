import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import FromOurBlogDetails from './pages/Blog/FromOurBlogDetails/FromOurBlogDetails'
import PlacesOverviewPage from './pages/Explore Places/Placesoverviewpage/PlacesOverviewPage'
import FromOurBlog from './pages/Blog/FromOurBlog/FromOurBlog'
import FlightTicketBookingCard from './pages/Bookings/FlightTicketsBooking/Component/FlightTicketBookingCard'
import Card from './pages/Blog/FromOurBlog/Card'



function App() {

  return (
    <>
      <BrowserRouter>
					<AppRoutes />				
			</BrowserRouter>

      {/* <FromOurBlog/> */}
      {/* <FromOurBlogDetails/> */}
      {/* <PlacesOverviewPage/> */}
      {/* <FlightTicketBookingCard/> */}
      {/* <Card/> */}
      
      

    </>
  )
}

export default App
