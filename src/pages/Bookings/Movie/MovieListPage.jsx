import { TbMovie } from "react-icons/tb";
import { IoIosArrowRoundForward } from "react-icons/io";
import MovieListDetailsComp from "./components/movielistdetails";
import img from '@assets/Images/Image 2025.jpeg'
import img1 from '@assets/Images/img1.jpg'
import img2 from '@assets/Images/img2.jpg'
import img3 from '@assets/Images/img3.jpg'
import img5 from '@assets/Images/img5.jpg'
import img6 from '@assets/Images/img6.jpg'
import { useNavigate } from "react-router-dom";


const MoveListsComp=()=>{
    const Details = [
        {id:1,
         image: img,
         name:"The Quantum Paradox",
         genre:"Sci-Fi, Thriller"  ,
         star:4.5
        },
         {id:2,
         image: img1,
         name:"City of Dreams",
         genre:"Drama, Romance" ,
         star:4.2 
        },
         {id:3,
         image: img2,
         name:"The Last Guardian",
         genre:"Action, Adventure" ,
         star:4.7 
        },
         {id:4,
         image: img3,
         name:"Laugh Out Loud",
         genre:"Comedy"  ,
         star:4
        },
         {id:5,
         image: img5,
         name:"Mystery at Midnight",
         genre:"Mystery, Horror"  ,
         star:3.9
        },
         {id:6,
         image: img6,
         name:"Eternal Spring",
         genre:"Animation, Fantasy"  ,
         star:4.6
        }
    ]

   const navigate = useNavigate()
  return(
        <>
      
            <div className="p-1 rounded-xl shadow-sm flex gap-2 bg-violet-200 w-fit">
                <TbMovie className="text-violet-600 mt-1 w-4 h-3.5"/><div className="text-violet-600 text-sm">Now Showing</div>
            </div>
            <div className="relative flex mt-2">
                <div className="text-3xl font-bold">Latest Movies </div>
                <div className="p-0.5 rounded-xl shadow-sm bg-white flex absolute right-2 mt-3 cursor-pointer"  onClick={()=>navigate('/ViewAllMovies')}><div className="text-sm px-1 font-bold">View All Movies</div><IoIosArrowRoundForward className="mt-0.5 w-6 h-5"/>
                </div>
            </div>
            <div className="text-sm text-gray-500">Book tickets for the latest blockbusters</div>

            <div className="mt-12 grid lg:grid-cols-6 md:grid-cols-3 sm:grid-cols-2 gap-6">
                {Details.map((item)=>(
                    <MovieListDetailsComp key ={item.id} value={item}/>
                ))}
                
            </div>


       
        </>
    )
}
export default MoveListsComp;