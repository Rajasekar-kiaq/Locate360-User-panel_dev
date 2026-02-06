import { LuBuilding2 } from "react-icons/lu";
import imgbg from '@/assets/Images/bg1.jpg'
import { FaStar } from "react-icons/fa";
import { useState } from "react";
import CategoryComp from "@/components/all_service_category_page/Categories";
import img4 from '@/assets/images/image2025.jpeg'
import img1 from '@/assets/images/image1.jpg'
import img2 from '@/assets/images/image2.jpg'
import img3 from '@/assets/images/image3.jpg'
import img5 from '@/assets/images/image5.jpg'
import img6 from '@/assets/images/image6.jpg'
import img7 from '@/assets/images/image2.jpg'
import img8 from '@/assets/images/image6.jpg'
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoSearchOutline } from "react-icons/io5";
import { GiKnifeFork } from "react-icons/gi";
import { LuBuilding } from "react-icons/lu";
import { FiHome } from "react-icons/fi";
import { TbContract } from "react-icons/tb";
import { LuCar } from "react-icons/lu";
import { LuGraduationCap } from "react-icons/lu";
import { FiShoppingBag } from "react-icons/fi";
import { FaSpa } from "react-icons/fa6";
import { GoLaw } from "react-icons/go";
import { LuPawPrint } from "react-icons/lu";
import { MdOutlineCalendarToday } from "react-icons/md";
import { LuHeartPulse } from "react-icons/lu";
import { LuMusic } from "react-icons/lu";
import { MdOutlineFitnessCenter } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa6";
import AllCategoryComp from "@/components/all_service_category_page/AllCategories";
import { useNavigate } from "react-router-dom";
import KQ_Button from "@/common/kq_components/KQ_Button";


const AllServicesCategoryComp=()=>{
    const navigate = useNavigate()

    const details = [
        {id:1,
        img:img1,
        name:"Restaurants",
        no:"15,420",
        icon: GiKnifeFork,
        navi: "restaurentservicecategory"
        },
        {id:2,
        img:img2,
        name:"Hotels",
        no:"8,932",
        icon: LuBuilding,
        navi: "/HotelsPage",

        },
        {id:3,
        img:img3,
        name:"Home Services",
        no:"12,341",
        icon: FiHome ,
        navi: "/HomeServicesPage"


        },
        {id:4,
        img:img4,
        name:"Contractors",
        no:"7,654",
        icon: TbContract,
        navi: "/ContractorsPage"

        },
        {id:5,
        img:img5,
        name:"Auto Services",
        no:"9,821",
        icon: LuCar ,
        navi:"/AutoServicesPage"

        },
        {id:6,
        img:img6,
        name:"Beauty & Spa",
        no:"11,234",
        icon: FaSpa ,
        navi:"/Beauty&spaPage"

        },
        {id:7,
        img:img7,
        name:"Shopping",
        no:"18,765",
        icon: FiShoppingBag ,
        navi:"/ShoppingsPage"


        },
        {id:8,
        img:img8,
        name:"Education",
        no:"6,543",
        icon: LuGraduationCap ,
        navi:"/EducationPage"

        }
    ]

    
    const Catdetails =[
        {id:1,
            img:img1,
        name:"Restaurants",
        no:"15,420",
        icon: GiKnifeFork,
        iconBg: "bg-pink-600",
        navi:"restaurentservicecategory"


    },
    {id:2,
        img:img2,
        name:"Hotels",
        no:"8,932",
        icon: LuBuilding ,
        iconBg: "bg-blue-400",
        navi:"/HotelsPage"

        
        },
        {id:3,
        img:img3,
        name:"Home Services",
        no:"12,341",
        icon: FiHome,
        iconBg: "bg-green-600",
        navi:"/HomeServicesPage"



        },
        {id:4,
        img:img4,
        name:"Contractors",
        no:"7,654",
        icon: TbContract ,
        iconBg: "bg-orange-400",
        navi:"/ContractorsPage"

        
        
    },
    {id:5,
        img:img5,
        name:"Auto Services",
        no:"9,821",
        icon: LuCar ,
      iconBg: "bg-purple-600",
        navi:"/AutoServicesPage"


      
    },
    {id:6,
        img:img6,
        name:"Beauty & Spa",
        no:"11,234",
        icon: FaSpa ,
      iconBg: "bg-pink-500",
        navi:"/Beauty&spaPage"



    },
    {id:7,
        img:img7,
        name:"Shopping",
        no:"18,765",
        icon: FiShoppingBag ,
      iconBg: "bg-green-500",
        navi:"/ShopingsPage"



        },
        {id:8,
        img:img8,
        name:"Education",
        no:"6,543",
        icon: LuGraduationCap ,
      iconBg: "bg-orange-500",
        navi:"/EducationPage"


        },
         {id:9,
        name:"Health & Medical",
        no:"13,456",
        icon: LuHeartPulse ,
      iconBg: "bg-blue-600",
        navi:"/Health&MedicalPage"


        },
            {id:10,
    
        name:"Real Estate",
        no:"5,432",
        icon: LuBuilding2 ,
        iconBg: "bg-cyan-500",
        navi:"/RealEstatePage"

        
    },
            {id:11,
        name:"Event Services",
        no:"4,321",
        icon: MdOutlineCalendarToday ,
      iconBg: "bg-green-300",
        navi:"/EventServicesPage"


        },
            {id:12,
        name:"Pet Services",
        no:"3,210",
        icon: LuPawPrint ,
        iconBg: "bg-orange-400",
        navi:"/PetServicesPage"


        },
            {id:13,
        name:"Legal Services",
        no:"2,987",
        icon: GoLaw ,
        iconBg: "bg-pink-700",
        navi:"/LegalservicesPage"

        
    },
    {id:14,
        name:"Financial",
        no:"6,543",
        icon: GoLaw ,
        iconBg: "bg-blue-400",
        navi:"/FinancialPage"


        },
            {id:15,
                name:"Fitness",
        no:"5,678",
        icon: MdOutlineFitnessCenter ,
      iconBg: "bg-green-200",
        navi:"/FitnessPage"

      
    },
    {id:16,
        name:"Entertainment",
        no:"6,789",
        icon: LuMusic ,
        iconBg: "bg-orange-200",
        navi:"/EntertainmentPage"

    }
    
]


const exploreall =()=>{
    document.getElementById("all-cat").scrollIntoView({behavior:'smooth'})
}

const [Search, setSearch] = useState("")
    const filteredData = Search.trim().length>0 ? Catdetails.filter((items)=>(
        items.name.toLowerCase().includes(Search.toLowerCase())

    )):[];

      
    return(
        <>

        <div className="w-full h-auto" style={{backgroundImage:`url(${imgbg})`}}>
            <div className="flex flex-col items-center gap-4 pt-20">
                {/* <button className="mt-6 rounded-lg border border-white  p-1.5  w-fit flex gap-2 cursor-pointer" onClick={exploreall} >
                    <FaArrowTrendUp className="text-white text-xs mt-1"/><div className="text-xs text-white" >Explore All Categories</div>
                </button> */}
                <KQ_Button 
                type="next"
                onClick={exploreall}
                Icon={FaArrowTrendUp}
                text="Explore All Categories"
                className="mt-6 rounded-lg border border-white  p-1.5  w-fit flex gap-2 cursor-pointer"
                />
                <div className="text-7xl text-white font-bold text-center">Browse All Service Categories</div>
                <div className="text-white text-center">Find the perfect service provider from the progresive list of categories</div>
                <form action="">
                    <div className="relative">
                        <IoSearchOutline className="absolute mt-8.5 ml-4 text-gray-500"/>

                    </div>
            
                    <input type="text" value={Search} onChange={(e)=>{setSearch(e.target.value)}} className=" outline-0 bg-stone-100 rounded-xl shadow-md p-3 w-auto lg:w-120 md:w-120 flex gap-2 mt-4 mb-8 cursor-pointer pl-10" placeholder="Search Categories...."  />
                    
                </form>      
                
            </div>
        </div>
                 {Search.trim().length >0 && filteredData.length ===0 &&(
                    <div className="font-bold text-center pt-4">No results Found</div>)}
        <div className="px-10 pt-4 grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4">


                     {filteredData.map((saved)=>(
                         <AllCategoryComp key={saved.id} value={saved}/>
                        )
                  )
                }

        </div>

        <div className="p-10 mt-4">

        <div className="flex gap-2 text-3xl font-bold"><FaStar className="text-yellow-500 mt-1 " />Most Popular</div>
        <div className="text-gray-500 text-sm mt-1">Trending Service Category</div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6">
            {details.map((item)=>(
                <CategoryComp key={item.id} value={item}/>
            ))}
        </div>

        <div id="all-cat"></div>


        <div className="bg-stone-100 mt-20 rounded-xl ">
            <div className="font-bold text-3xl pt-5 px-5 ">All Categories (16)</div>
            <div className="shadow-sm w-full bg-stone-200 mt-5 p-4  grid grid-cols-1 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-4">

           {Catdetails.map((items)=>(
               <AllCategoryComp key={items.id} value={items}/>
            ))}
            </div>
        </div>
        </div>
        <div className="w-full bg-linear-to-b from-black to-stone-100 p-4">
            <div className="flex flex-col items-center gap-6 p-2">

            <div className="text-3xl font-bold text-white">Can't Find What You're Looking For?</div>
            <div className="text-sm text-white">Let us Know and we'll help you find the right service provider</div>
            <div className="w-fit p-1.5 bg-white shadow-md rounded-xl mb-6 flex gap-2 cursor-pointer" onClick={()=>navigate('/Contactsupport')}><div className="text-sm font-semibold">Contact Support</div><FaArrowRight className="mt-1" /></div>
            </div>
        </div>
        </>
    )
}
export default AllServicesCategoryComp;