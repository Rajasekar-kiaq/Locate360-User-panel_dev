const base="/"

export const routePath={
    auth:{
        register:base + "register",
        login:base + "login",
        passwordupdate: base + "passwordupdate"
    },
    app:{
        home:base + "home",
        dashboard:base + "dashboard",
        restaurentservicecategory: base + "restaurentservicecategory",
        savedbusiness:base + "savedbusiness", 
         restaurant: base + "restaurant",
         restaurantDetailingView: base + "restaurantDetailing",
         myEnquiries: base + " myEnquiries",
         call: base + "call",
         SeeAvailability: base + "seeAvailability",
         overView : base + "Overview" ,
        Restaurantdetailingpage : base + "Restaurantdetailingpage",
        ElectricityCard : base + "ElectricityCard",
        ElectricityBillDetails : base + "ElectricityCard/ElectricityBillDetails",
        FlightTicketInfo : base + "FlightTicketInfo",
        FlightAvailable :  base + "FlightTicketInfo/FlightAvailable",
        PassengerDetails : base + "FlightTicketInfo/FlightAvailable/PassengerDetails",
  
    }
}