import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen w-full bg-[#EBEFF3] overflow-hidden">
      
      <div className="w-full h-[90px] flex  shadow-md fixed top-0 left-0  bg-white z-50">
        <Navbar />
      </div>

      <div className="flex-1 w-full mt-[90px] mb-[70px] px-6 py-4 overflow-hidden">
        <Outlet />
      </div>

      <div className="w-full  shadow-md fixed bottom-0 left-0 bg-black text-white z-50">
        <Footer />
      </div>
    </div>
  )
}

export default MainLayout