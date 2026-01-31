import React from 'react'

const BookingSummary3 = () => {
  return (
    <div>
        <div className="felx flex-col ml-4">
              <h2 className="font-semibold text-lg">Food & Beverages</h2>
              <div className="my-2 mr-4">
                <div className="flex justify-between">
                  <h2 className="font-semibold text-sm">Popcorn (Large) x</h2>
                  <h2 className="font-semibold text-sm">$25</h2>
                </div>
                <div className="flex justify-between">
                  <h2 className="font-semibold text-sm">Popcorn (Medium) x</h2>
                  <h2 className="font-semibold text-sm">$15</h2>
                </div>
                <div className="flex justify-between">
                  <h2 className="font-semibold text-sm">Coke (Large) x</h2>
                  <h2 className="font-semibold text-sm">$12</h2>
                </div>
              </div>
              <h2 className="font-semibold text-sm">Food Total:</h2>
              <h2 className="font-semibold text-sm">$520</h2>
            </div>
      
    </div>
  )
}

export default BookingSummary3
