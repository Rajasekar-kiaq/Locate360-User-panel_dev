import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import RouteConfig from './routes/Routeconfig'


function App() {

  return (
    <>
      <BrowserRouter>
					<RouteConfig/>
			</BrowserRouter>
   

    </>
  )
}

export default App
