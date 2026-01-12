import React from 'react'
import { SeeAvailability } from '../components/RestaurantCategory/SeeAvailability'

const base = "/"

export const routePath = {

    app: {
        restaurant: base + "restaurant",
        restaurantDetailingView: base + "restaurantDetailing/:id",
        myEnquiries: base + " myEnquiries",
        call: base + "call",
        SeeAvailability: base + "seeAvailability"
    }


}

export default routePath