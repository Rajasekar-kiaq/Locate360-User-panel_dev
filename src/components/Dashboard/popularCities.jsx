import { IoLocationOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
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
        <div className="bg-gray-50 p-8 shadow-sm" onClick={()=>navigate("/placesoverview")}>

            <div className="text-2xl text-center font-bold ">Explore Popular Cities</div>
            <div className="text-sm text-gray-500 text-center mt-2">Find local businesses in major cities</div>

            <div className="flex justify-center">

                <div className="grid grid-cols-6 gap-3 mt-10 justify-center items-center ">
                    {itemdetails.map((items) => (
                        <div key={items.id} className="p-1 md:p-2 rounded-2xl cursor-pointer hover:shadow-lg border border-gray-200 flex flex-col justify-center items-center">
                            <IoLocationOutline />
                            <div>{items.name}</div>
                        </div>
                    ))}
                </div>
            </div>
            </div >

            )
}
            export default PopularCities;