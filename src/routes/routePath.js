const base="/"

export const routePath = {
    auth:{
        authlayout:base,
        register:base + "register",
        loginpage: base + "loginpage",
        verifyotp: base + "verifyotp",
        passwordupdate: base + "passwordupdate"
    },
    app:{
        applayout : base,
        home:base + "home",
        dashboard:base + "dashboard",
        error : base + "error",
        selectshowpage : base + 'selectshowpage',
        searchpage : base+"searchpage",
        dealsdiscountpage1 : base + "dealsdiscountpage1",
        dealsdiscountpage2 : base + "dealsdiscountpage2",
        fooddrinks: base + "fooddrinks",
        dthcard: base + "dthcard",
        billdetails: base + "billdetails",
        fromourblog: base + "fromourblog",
        blog: base + "blog/:id",
        placesoverview: base + "placesoverview",
        flightbooking: base + "flightbooking",
        savedbusiness:base + "savedbusiness", 
        restaurentservicecategory: base+"allservices"+base+"restaurentservicecategory",
        savedbusiness:base + "savedbusiness", 
         restaurant: base + "restaurant",
         restaurantDetailingView: base + "restaurantDetailing",
         myEnquiries: base + " myEnquiries",
         call: base + "call",
         SeeAvailability: base + "seeAvailability",
         overView : base + "Overview" ,
        Restaurantdetailingview : base + "allservices"+base+"restaurentservicecategory"+base+":id",
        ElectricityCard : base + "ElectricityCard",
        ElectricityBillDetails : base + "ElectricityCard/ElectricityBillDetails",
        FlightTicketInfo : base + "FlightTicketInfo",
        FlightAvailable :  base + "FlightTicketInfo/FlightAvailable",
        PassengerDetails : base + "FlightTicketInfo/FlightAvailable/PassengerDetails",
        flightBookingCard: base + "flightBookingcard",
        serviceCategories: base + "serviceCategories",
        selectedseats :base+'selectSeatPage',
        allservices:base+'allservices',
        movieslists:base+'movieslists',
        billdetailstravelbooking : base + "billdetailstravelbooking",
        movie : base+"movie"+base+":value",
        enquirey:base + "enquirey",
        profile:base+'profile',


    },
    auth:{

    }
}

