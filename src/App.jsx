import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RouteConfig from './routes/RouteConfig'
import TrendingNow from './components/Dashboard/Trending'
import PopularCities from './components/Dashboard/popularCities'
import Download from './components/Dashboard/download'


function App() {

  return (
    <>
      <BrowserRouter>
					{/* <RouteConfig/> */}
          <TrendingNow/>
          <PopularCities/>
          <Download/>
			</BrowserRouter>
 
   

    </>
  )
}

export default App
