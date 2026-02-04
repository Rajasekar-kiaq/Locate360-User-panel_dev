import { useNavigate } from "react-router-dom";
import KQ_Button from "@/common/kq_components/kq_button/KQ_Button";

const PopularCities = () => {
    const itemdetails = [
        { id: 1, name: "New York", navi: "/newyork" },
        { id: 2, name: "Los Angeles", navi: "/losangeles" },
        { id: 3, name: "Chicago", navi: "/chicago" },
        { id: 4, name: "Houston", navi: "/houston" },
        { id: 5, name: "Phoenix", navi: "/phoenix" },
        { id: 6, name: "Philadelphia", navi: "/philadelphia" },
        { id: 7, name: "San Antonio", navi: "/sanantonio" },
        { id: 8, name: "San Diego", navi: "/sandiego" },
        { id: 9, name: "Dallas", navi: "/dallas" },
        { id: 10, name: "San Jose", navi: "/sanjose" },
        { id: 11, name: "Austin", navi: "/austin" },
        { id: 12, name: "Jacksonvilie", navi: "/jacksonvilie" },

    ];
    const navigate = useNavigate();
    return (
        <div className=" p-8" onClick={()=>navigate("/placesoverview")}>

            <div className="text-2xl text-center font-bold ">Explore Popular Cities</div>
            <div className="text-sm text-gray-500 text-center mt-2">Find local businesses in major cities</div>

            <div className="flex justify-center">

                <div className="grid grid-cols-6 gap-3 mt-10 justify-center items-center ">
                    {itemdetails.map((items) => (
                    
                        <KQ_Button
                        key={items.id}
                        type="next"
                        varient="PopularCities"
                        name={items.name}
                        />
                    ))}
                </div>
            </div>
            </div >

            )
}
            export default PopularCities;