import React, { useState } from "react";
import bg from "@/assets/HotelImages/hotel-bg.jpg";
import { useNavigate } from "react-router-dom";

const HotelInfo = () => {

  const [destination, setDestination]=useState("");
  const [checkin, setCheckin]=useState("");
  const [checkout, setCheckout]=useState("");
  const [night, setNight] = useState(1);
  const [room, setRoom] = useState(1); 
  const [adult, setAdult] =useState(1); 
  const [child, setChild] =useState(0); 

  const [err , setErr] =useState({});
  
  const navigate = useNavigate();

  const handleSearch=()=>{
    let newErr ={};
    
    if (!checkin) {
      newErr.checkin="Select Date"      
    }
    if (!checkout) {
      newErr.checkout="Select Date"      
    }
    if(Object.keys(newErr).length > 0){
      setErr(newErr);
      return;
    }

    navigate("HotelAvailable",{
    state:{
          destination,
          checkin,
          checkout,
          night,
          room,
          adult,
          child,
    },
    })
  }
  
  return (
    <>
      <div className="bg-white">
        {/* nav */}
        <div className="mx-10 flex">
          <button className="p-2 hover:bg-gray-200 px-5 rounded-md" onClick={()=>navigate("/FlightTicketInfo")}>
            <i class="ri-flight-takeoff-fill"></i> Flight
          </button>
          <button className="bg-black text-white p-2 px-5 rounded-md" onClick={()=>navigate("/HotelInfo")}>
            <i class="ri-hotel-line"></i> Hotel
          </button>
          <button className="p-2 hover:bg-gray-200 px-5 rounded-md" onClick={()=>navigate("/BusBookingInfo")}>
            <i class="ri-bus-line"></i> Bus
          </button>
        </div>

        {/* bg image */}
        <div
          className="lg:h-130 md:h-160 mx-5 bg-center relative"
          style={{ backgroundImage: `url(${bg})` }}>
          <div className="absolute top-15 w-full">
            <div className="bg-blue-950 rounded-xl ms-10 me-10 p-5 border border-gray-300">

              {/* inputs   */}

              <div className="w-full">
                <div className="justify-between gap-5 mt-2">
                  <div className="grid w-full">
                    <span className="text-white ">
                      Destination
                    </span>

                    <div className="bg-white rounded-md h-10 mt-2 flex items-center md:max-w-full">
                      <div className="text-gray-500 ms-2">
                        <i class="ri-map-pin-line"></i>
                      </div>

                      <input type="text" name="from" value={destination}
                        placeholder=" Search Destination" onChange={(e)=>setDestination(e.target.value)}
                        className="border-none  text-sm outline-0 w-full"
                      />
                    </div>
                   </div>
                  <div className="text-blue-500 font-semibold mt-2">
                    <a href="">Click here for International Hotels</a>
                  </div>
                </div>

                  {/* 4 input */}
                <div className=" lg:flex mt-4 w-full items-center justify-between gap-5 md:grid grid-cols-2">
                  <div className="grid w-full">
                    <span className="text-white">Check-In</span>
                    <input type="date" onChange={(e)=>{setCheckin(e.target.value)}}className="bg-white rounded-md my-2 h-10" />
                    {err.checkin && (
                      <p className="text-red-500 text-sm mt-1">{err.checkin}</p>
                    )}
                  </div>

                  <div className="grid w-full">
                    <span className="text-white">Check-Out</span>
                    <input type="date" onChange={(e)=>{setCheckout(e.target.value)}} className="bg-white rounded-md my-2 h-10"/>
                    {err.checkout && (
                      <p className="text-red-500 text-sm mt-1">{err.checkout}</p>
                    )}
                  </div>

                  <div className="grid w-full">
                    <span className="text-white">No Of Nights</span>
                    <div className="bg-white h-10 rounded-md flex justify-between px-2">
                      <button className="items-start" onClick={() => setNight(night - 1)}> - </button>
                      <span className="items-center flex">{night}</span>
                      <button className="items-end" onClick={() => setNight(night + 1)}> + </button>
                    </div>
                  </div>

                  <div className="grid w-full">
                    <span className="text-white">No Of Rooms</span>
                    <div className="bg-white h-10 rounded-md flex justify-between px-2">
                      <button className="items-start" onClick={() => setRoom(room - 1)}> - </button>
                      <span className="items-center flex">{room}</span>
                      <button className="items-end" onClick={() => setRoom(room + 1)}> + </button>
                    </div>
                  </div>
                </div>
                <div className="w-full flex gap-5 mt-5">
                  <div className="grid w-full bg-gray-600 rounded-xl">
                    <div className="p-2">
                      <span className="text-white">Room 1 - Adult 12 *</span>
                        <div className="bg-white h-10 rounded-md flex  justify-between px-2 required:">
                          <button className="items-start" onClick={() => setAdult(adult - 1)}> - </button>
                          <span className="items-center flex">{adult}</span>
                          <button className="items-end" onClick={() => setAdult(adult + 1)}> + </button>
                        </div>
                    </div> 
                  </div>
                  <div className="grid w-full bg-gray-600 rounded-xl">
                    <div className="p-2">
                      <span className="text-white">Children 0-12</span>
                        <div className="bg-white h-10 rounded-md flex  justify-between px-2 required:">
                          <button className="items-start" onClick={() => setChild(child - 1)}> - </button>
                          <span className="items-center flex">{child}</span>
                          <button className="items-end" onClick={() => setChild(child + 1)}> + </button>
                        </div>
                    </div> 
                  </div>
                </div>
              </div>

              <div className="w-full mt-5">
                <div className="text-center">
                  <button className="bg-blue-600 px-10   py-2 rounded-md text-white text-sm" onClick={handleSearch}>
                    SEARCH
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="m-10">
          <h1 className="font-bold text-3xl text-center">
           Book Hotels Online
          </h1>
          <p className="text-sm text-gray-500 mt-5 mx-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio nihil
            sint optio alias assumenda enim culpa natus officia! reprehenderit
            nisi quia id beatae dolore repellat minima aspernatur velit
            excepturi. Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Inventore neque officiis, nam, sapiente reiciendis repudiandae
            repellendus nisi hic ipsam doloribus ex dolorum temporibus qui.
            Adipisci alias praesentium soluta omnis vel.
          </p>
        </div>
      </div>
    </>
  );
};

export default HotelInfo;
