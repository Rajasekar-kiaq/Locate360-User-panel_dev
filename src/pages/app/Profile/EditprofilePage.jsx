import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Imgh from '@assets/Images/img6.jpg'


const EditprofilePage = () => {
   const [formdata, setformdata] = useState({
    name:"",
    email:""
   })

   useEffect(()=>{
    const saved =localStorage.getItem("Profile")
    if (saved){
        setformdata(JSON.parse(saved))
    }
   },[])
    const navigate = useNavigate()

    const handleChange =(e)=>{
        setformdata({

            ...formdata,[e.target.name]:e.target.value
        })

    }

    const handleSave=()=>{
        
        localStorage.setItem("Profile",JSON.stringify(formdata))
        setshowtoast(true)
        setTimeout(()=>{
            setshowtoast(false)
            navigate('/profile')
        },1500)
 
      
    }

    const [showtoast,setshowtoast] = useState(false)

     const initials = formdata.name.split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();



  
  return (
    <>
    {/* <div className='min-h-screen items-center justify-center'>

<input className='border' name='name' value={formdata.name} type="text" onChange={handleChange} />
<input className='border' name='email' value={formdata.email} type="text" onChange={handleChange} />

<button onClick={handleSave}>Save</button>
</div> */}
    {/* <div onClick={onnameChange("sarah")}>Edit name</div> */}

    <div className='min-h-screen flex items-center justify-center bg-gray-300 p-4'>
{showtoast && (
    <div className='absolute top-5 right-6 bg-green-500 text-white px-4 py-2 rounded shadow-2xl'>Profile Updated Succesfully !!</div>
)}
        <div className='bg-white w-full max-w-md rounded-xl shadow-lg p-6'>
            {/* <div className='flex justify-center'>
                <img src={Imgh} className='w-20 h-20 rounded-full border-5 border-gray-600' alt="" />
            </div> */}
        <div className='flex justify-center p-2'>

            <div
            className="w-20 h-20 border-4  rounded-full
            flex items-center justify-center  text-2xl font-bold mr-4"
            >
            {initials}
          </div>
              </div>
            <div className='text-center mt-4 flex justify-center gap-4'>
<label htmlFor="" className='font-bold'>Edit name</label>
            <input className='border-2 border-gray-300 p-1 rounded-xl text-center' name='name' value={formdata.name} type="text" onChange={handleChange} />
            </div>

            <div className='text-center mt-4 flex justify-center gap-4'>

<label htmlFor="" className='font-bold'>Edit Email</label>

    <input className='border-2 border-gray-300 p-1 rounded-xl text-center' name='email ' value={formdata.email} type="text" onChange={handleChange} />
            </div>
            
<div className='flex justify-center '>

    <button className='w-26 p-3 flex justify-center items-center mt-4 text-center py-2 rounded-xl bg-gray-500 text-white font-semibold hover:bg-gray-700 transition cursor-pointer' onClick={handleSave}>Save</button>
</div>

            </div>
            </div>


    </>
  )
}

export default EditprofilePage;