import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { RestaurantContextProvider } from './pages/app/Service Management/Restuarant Category/RestaurantContext'



createRoot(document.getElementById("root")).render(
  <RestaurantContextProvider>
  <StrictMode>
     <BrowserRouter>
     
     <App />
    
     </BrowserRouter>
  </StrictMode>
   </RestaurantContextProvider>
)
