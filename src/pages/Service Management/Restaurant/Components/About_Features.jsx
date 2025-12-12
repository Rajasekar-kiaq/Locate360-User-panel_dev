function About_Features() {
  return (
    <>

    {/* Business about content */}

      <div className="bg-white rounded-2xl shadow-md mx-12 my-5 p-7">
        <div className="flex items-center gap-1.5">
          <span className="text-2xl">
            <i class="ri-information-line"></i>
          </span>
          <h1 className="font-bold text-3xl"> About this Business </h1>
        </div>

        <p className="my-5 text-gray-500">
          Fine dining experience with authentic Indian cuisine and modern
          ambiance.
        </p>
        <span className="text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore illo
          voluptatum suscipit corrupti voluptates. Ipsum, molestias ab tempora
          distinctio voluptate minus nemo necessitatibus unde laborum impedit ea
          vero temporibus vel rem consequuntur totam facilis expedita optio
          officiis. Sequi, sed itaque.
        </span>
      </div>


    {/* Feature $ Aminites */}


      <div className="bg-white rounded-2xl shadow-md mx-12 my-5 p-7">
        <div className="flex items-center gap-1.5">
          <span className="text-2xl">
            <i class="ri-checkbox-circle-line"></i>
          </span>
          <h1 className="font-bold text-3xl"> Features & Amenities </h1>
        </div>

        <div className="grid grid-cols-2 gap-1.5 mt-3">
          <div className="bg-gray-50 p-2 m-2 rounded-xl flex gap-1.5 items-center">
            <div className="bg-gray-200 p-1.5 px-2.5 rounded-md ">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <p> Parking</p>
          </div>

          <div className="bg-gray-50 p-2 m-2 rounded-xl flex gap-1.5 items-center">
            <div className="bg-gray-200 p-1.5 px-2.5 rounded-md ">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <p> Wifi</p>
          </div>

          <div className="bg-gray-50 p-2 m-2 rounded-xl flex gap-1.5 items-center">
            <div className="bg-gray-200 p-1.5 px-2.5 rounded-md ">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <p> Outdoor Seating</p>
          </div>

          <div className="bg-gray-50 p-2 m-2 rounded-xl flex gap-1.5 items-center">
            <div className="bg-gray-200 p-1.5 px-2.5 rounded-md ">
              <i class="ri-checkbox-circle-line"></i>
            </div>
            <p> Wheelchair Accessible</p>
          </div>
        </div>
      </div>
    </>
  );
}
export default About_Features;
