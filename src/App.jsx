import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import FlightTicketInfo from "./pages/Bookings/Flight_booking/FlightTicketInfo";
// import FlightAvailable from "./pages/Bookings/Flight_booking/FlightAvailable";
// import PassengerDetails from "./pages/Bookings/Flight_booking/PassengerDetails";



function App() {
  return (
    <>
      <BrowserRouter>
        <AppRoutes />
        {/* <FlightTicketInfo/> */}
      </BrowserRouter>
    </>
  );
}

export default App;
