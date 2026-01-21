
import Img from '@/assets/Images/Image 2025.jpeg';
import { HiOutlineTicket } from "react-icons/hi";



const MovieDetails=({value})=>{
    return(
        <>

        <div className='w-full px-5 text-white bg-linear-to-r from-violet-900 to-orange-100 '>
        <img src={Img} alt="" className='rounded-2xl p-2 w-32' />
        <button className='bg-gray-100 text-gray-500 m-2 p-1 px-8 rounded-md text-sm flex'>
          Now Booking
          </button>
        <p className='md:text-5xl font-bold text-3xl m-2'>{value.Moviename}</p>
        <div className='flex gap-2  mt-4 m-2'>
    
            <button className='bg-gray-100 text-gray-500 p-1 rounded-md px-2 text-sm m-2'>{value.Genre}</button>
       
        <div className="m-2">{value.Duration}</div>
        <div className="m-2">{value.Certificate}</div>
        <div className="m-2">{value.Movieyear}</div>
        </div>
        <div className='p-2 m-2'>Experience the ultimate cinematic adventure with state-of-the-art sound</div>

    </div>


      <div className="p-2 w-47 gap-3 rounded bg-orange-400 absolute right-8 mt-3 flex ">
            <HiOutlineTicket className="mt-1 text-white" /> <div className="text-sm text-white ">{value.Moviename}</div>
        </div>

        </>
    )
}

export default MovieDetails;