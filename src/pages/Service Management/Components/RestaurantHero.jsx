
function RestaurantHero() {
  return (
    <>
      <div className=" relative bg-[url('https://thumbs.dreamstime.com/b/summer-garden-terrace-chinese-asian-restaurant-ai-created-content-design-background-instagram-facebook-wall-painting-image-325293990.jpg?w=1400')] w-full h-100 bg-cover bg-center">
        <div className="">
          <button className="rounded-md shadow-2xl p-1.5 bg-gray-50 absolute top-10 right-10 cursor-pointer">
            <i class="ri-folder-image-line"></i> View Photos (6)
          </button>
        </div>

        <div className="absolute top-40">

          <div className="mx-10 my-3 text-sm">
            <button className="text-white bg-orange-500 px-4 py-2 rounded-xl mx-2">
                <i class="ri-bard-line"></i> Featured
              
            </button>
            <button className="text-white bg-blue-600 px-4 py-2 rounded-xl mx-2">
                <i class="ri-verified-badge-line"></i> Verified
             
            </button>
            <button className="text-white bg-green-500 px-4 py-2 rounded-xl mx-2">
                <i class="ri-history-line"></i>  Open Now
            
            </button>
            <button className="text-black bg-amber-50 px-4 py-2 rounded-xl mx-2">
              Restaurants
            </button>
          </div>

          <h1 className="mx-12 my-3 font-bold text-gray-50 text-5xl">
            The Grand Palace Restraurant
          </h1>

          <div className="flex gap-10 mx-12 my-3 text-white">
            <button className="rounded-lg px-2 text-sm bg-gray-500 opacity-65 font-bold items-center border border-gray-300">
              ⭐⭐⭐⭐ <i className="fi fi-rr-star"> 4.5</i>
            </button>

            <span>
              (1234 <br />
              reviews)
            </span>
            <span>
              <i class="ri-map-pin-line"></i>1.2 km <br /> away
            </span>
            <span>
              <i class="ri-money-dollar-circle-line"></i> $$$ - <br />{" "}
              Restaurant
            </span>
          </div>

          <div className="flex gap-2 mx-12 my-3">
            <button className="text-black bg-white opacity-50 px-4 py-2 rounded-xl">
                <i class="ri-send-plane-line"></i>Send Enquiry
                </button>
            <button className="text-black bg-white opacity-50   px-4 py-2 rounded-xl">
                <i class="ri-file-text-line"></i> My Enquiries</button>
            <button className="text-black bg-white opacity-50  px-4 py-2 rounded-xl">
                <i class="ri-phone-line"></i> Call Now</button>
            <button className="text-black bg-white opacity-50  px-4 py-2 rounded-xl">
                <i class="ri-chat-4-line"></i> Chat</button>
            <button className="text-black bg-white opacity-50  px-4 py-2 rounded-xl">
                <i class="ri-send-plane-line"></i> Direction</button>
            <button className="text-black bg-white opacity-50  px-4 py-2 rounded-xl">
                <i class="ri-calendar-line"></i> Book Now</button>
          </div>
        </div>
      </div>
    </>
  );
}
export default RestaurantHero;
