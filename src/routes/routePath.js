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
         overView : base + "Overview" 
    }
}