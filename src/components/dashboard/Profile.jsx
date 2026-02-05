import React from 'react'
import Imgh from '@assets/images/image1.jpg'

const Navprofile = () => {
    const user={
        name:"Bharath",
        email:"samp@email.com",
        img:Imgh

    }
    const buttons =
    [{id:1,
        btnname:"Edit Profile",
        navi:"/Edit Profile"},
        {id:2,
        btnname:"My Bookings",
        navi:"/mybookings"},
        {id:1,
        btnname:"Logout",
        navi:"/logout"},
    ]
  return (
  <>
    <div className='min-h-screen flex items-center justify-center bg-gray-300 p-4'>
        <div className='bg-white w-full max-w-md rounded-xl shadow-lg p-6'>
            <div className='flex justify-center'>
                <img src={user.img} className='w-28 h-28 rounded-full border-3 border-gray-800' alt="" />
            </div>
            <div className='text-center mt-4'>
                <div className='text-2xl font-bold text-gray-800'>{user.name}</div>
                <div className='mt-1 text-gray-600'>{user.email}</div>
            </div>

            <div className='mt-6'>
                {buttons.map((items)=>(
                    <div key={items.id} className='w-full mt-3 text-center py-2 rounded-xl bg-gray-500 text-white font-semibold hover:bg-gray-700 transition cursor-pointer'>{items.btnname}</div>
                ))}
            </div>



        </div>
    </div>
  </>
  )
}

export default Navprofile