import React from 'react'
import { Outlet } from 'react-router-dom'


const AuthLayout = () => {
  return (
    <div className="w-full bg-[#EBEFF3] overflow-hidden">

      <div className="w-full overflow-hidden">
        <Outlet />
      </div>

    </div>
  )
}

export default AuthLayout;