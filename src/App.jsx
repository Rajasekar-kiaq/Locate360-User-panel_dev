import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import PlacesOverviewPage from './pages/Explore Places/Placesoverviewpage/PlacesOverviewPage'
import FlightTicketBookingCard from './pages/Bookings/FlightTicketsBooking/Component/FlightTicketBookingCard'


function App() {

  return (
    <>
      {/* <BrowserRouter>
					<AppRoutes />
				
			</BrowserRouter> */}
      
      {/* <PlacesOverviewPage/> */}
      <FlightTicketBookingCard/>

    </>
  )
}

export default App
