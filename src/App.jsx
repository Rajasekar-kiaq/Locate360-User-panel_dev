import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import Restuarant from './pages/Service Management/Restuarant Category/RestuarantOverView'
function App() {

  return (
    <>
      <BrowserRouter>
          
               
          
					   <AppRoutes />  
           {/* <Restuarant/> */}
			</BrowserRouter>
      
    </>
  )
}

export default App
