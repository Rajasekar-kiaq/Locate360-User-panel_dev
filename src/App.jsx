import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import RestaurantDetailingView from './pages/Service Management/Restuarant Category/RestaurantDetailingView'
import HeroBannerSection from './pages/Service Management/Restuarant Category/components/HeroBannerSection'
import MyEnquiries from './pages/Service Management/Restuarant Category/components/MyEnquiries'

function App() {

  return (
    <>
      <BrowserRouter>
          
               
					   <AppRoutes />  
             {/* <MyEnquiries/> */}
			</BrowserRouter>
      
    </>
  )
}

export default App
