import { useNavigate } from "react-router-dom";
import Img1 from '@/assets/cities/new-york.jpg'
import Img2 from '@/assets/cities/losangels.jpg'
import Img3 from '@/assets/cities/chicago.jpg'
import Img4 from '@/assets/cities/houston.jpg'
import Img5 from '@/assets/cities/pheonix.jpg'
import Img6 from '@/assets/cities/philadelphia.jpg'
import Img7 from '@/assets/cities/britain.jpg'
import Img8 from '@/assets/cities/sandiego.jpg'
import Img9 from '@/assets/cities/dallas.jpg'
import Img10 from '@/assets/cities/sanjose.jpg'
import Img11 from '@/assets/cities/austin.jpg'
import Img12 from '@/assets/cities/jacksonvillie.jpg'
import { IoLocationOutline } from "react-icons/io5";

const PopularCities = () => {
    const itemdetails = [
        { id: 1, name: "New York", navi: "/newyork" , img:Img1},
        { id: 2, name: "Los Vegas", navi: "/losangeles",img:Img2 },
        { id: 3, name: "Chicago", navi: "/chicago",img:Img3 },
        { id: 4, name: "Houston", navi: "/houston" ,img:Img4},
        { id: 5, name: "Pheonix", navi: "/pheonix", img:Img5 },
        { id: 6, name: "Philadelphia", navi: "/philadelphia",img:Img6 },
        { id: 7, name: "United Kingdom", navi: "/unitedkingdom",img:Img7 },
        { id: 8, name: "San Diego", navi: "/sandiego" ,img:Img8},
        { id: 9, name: "Dallas", navi: "/dallas",img:Img9 },
        { id: 10, name: "San Jose", navi: "/sanjose",img:Img10 },
        { id: 11, name: "Austin", navi: "/austin",img:Img11 },
        { id: 12, name: "Jacksonvilie", navi: "/jacksonvilie", img:Img12 },

    ];
    const navigate = useNavigate();
    return (
        <div className=" p-8" onClick={()=>navigate("/placesoverview")}>

            <div className="text-2xl text-center font-bold ">Explore Popular Cities</div>
            <div className="text-sm text-gray-500 text-center mt-2">Find local businesses in major cities</div>

            <div className="flex justify-center">

                <div className="grid grid-cols-6 gap-3 mt-10 justify-center items-center ">
                    {itemdetails.map((items) => (
                        <div key={items.id}
                        style={{backgroundImage:`url(${items.img})`, backgroundSize:"160px", backgroundPosition:"center", backgroundRepeat:"no-repeat", opacity:0.9}}
                        className={`p-5 md:p-5 inset-0 object-cover object-center md:text-sm text-white text-2xl font-medium cursor-pointer hover:shadow-lg rounded-2xl border  border-gray-200 flex flex-col justify-center items-center`}>
                            <IoLocationOutline />
                            <div className="text-white">{items.name}</div>
                        </div>
                    ))}
                </div>
            </div>
            </div >

            )
}
            export default PopularCities;