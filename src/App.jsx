import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import SelectedSeatsComp from './pages/Bookings/Movie/SelectSeatPage'




function App() {

  return (
    <>
      <BrowserRouter>
					<AppRoutes />
			</BrowserRouter>
   

    </>
  )
}

export default App
