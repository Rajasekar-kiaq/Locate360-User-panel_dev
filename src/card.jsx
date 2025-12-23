import React from 'react'

const card = () => {
  return (
         <div className="max-w-sm rounded-2xl shadow-lg bg-white overflow-hidden">

      <div className="relative h-40 w-full">
        <img
          src="https://images.unsplash.com/photo-1509395062183-67c5ad6faff9?q=80"
          alt="Windmills"
          className="h-full w-full object-cover"
        />

    
        <div className="absolute inset-0 bg-gradient-to-t from-orange-500/80 to-transparent" />

        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="bg-white rounded-xl p-4 shadow-md">
            <Zap className="text-orange-500" size={32} />
          </div>
        </div>
      </div>


      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800">Bills & Recharge</h2>

        <p className="text-gray-600 mt-1 text-sm">
          Pay mobile, electricity, DTH, water, gas bills & insurance instantly
        </p>

        
        <div className="mt-4">
          <span className="text-xs font-medium bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
            6 Services
          </span>
        </div>
      </div>
    </div>
  )
}

export default card