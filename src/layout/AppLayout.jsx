import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const AppLayout = () => {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-hidden">
      
      <div className="w-full h-[90px] flex  shadow-md fixed top-0 left-0  bg-white z-50">
        <Navbar />
      </div>

<<<<<<< HEAD
      <div className="flex-1 w-full mt-[90px] py-4 overflow-hidden">
=======
      <div className="flex-1 w-full mt-[90px] mb-[]   overflow-hidden">
>>>>>>> 6416be0b91972dfed16f51784803b6545d2e7457
        <Outlet />
      </div>

      <div className="w-full  shadow-md bottom-0 left-0 bg-black text-white z-50">
        <Footer />
      </div>
    </div>
  )
}

export default AppLayout