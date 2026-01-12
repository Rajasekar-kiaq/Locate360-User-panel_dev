import FlightAvailable from "@/componennts/Flight_booking/FlightAvailable"
import FlightTicketInfo from "@/componennts/Flight_booking/FlightTicketInfo"
import PassengerDetails from "@/componennts/Flight_booking/PassengerDetails"

const base ="/"

export const routerPath={
    auth:{
        login:base + "login",
        register: base + "register"
    },
    app:{
        home: base + "home",
        dashboard : base + "dashboard",
        Restaurantdetailingpage : base + "Restaurantdetailingpage",
        ElectricityCard : base + "ElectricityCard",
        ElectricityBillDetails : base + "ElectricityCard/ElectricityBillDetails",
        FlightTicketInfo : base + "FlightTicketInfo",
        FlightAvailable :  base + "FlightTicketInfo/FlightAvailable",
        PassengerDetails : base + "FlightTicketInfo/FlightAvailable/PassengerDetails",
    }
}