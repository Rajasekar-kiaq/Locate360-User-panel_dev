import { FiFilter } from "react-icons/fi";
import Imgh from "@/assets/Images/hotel_interior.jpg";
import { useState } from "react";
import SavedPageCard from "@/components/saved_place/Savedplaces";


const SavedProfile = () => {
 
  const [Carddata, setCarddata] = useState([
    {
      id: 1,
      img: Imgh,
      name: "The Grand Palace Restraurant",
      category: "Restaurant",
      star: "4.5",
      location: "Ahmedabad",
      km: " (3.2 kms)  ",
    },
    {
      id: 2,
      img: Imgh,
      name: "Pizza Paradise",
      category: "Cafe",
      star: "4.5",
      location: "Ahmedabad ",
      km: " (3.2 kms)",
    },
    {
      id: 3,
      img: Imgh,
      name: "Sushi Masters",
      category: "Restaurant",
      star: "4.5",
      location: "Ahmedabad",
      km: "(3.2 kms) ",
    },
    {
      id: 4,
      img: Imgh,
      name: "The Holiday Inn",
      category: "Hotel",
      star: "4.5",
      location: "Ahmedabad",
      km: "(3.2 kms)",
    },
    {
      id: 5,
      img: Imgh,
      name: "The Budget Stay",
      category: "Hotel",
      star: "4.5",
      location: "Ahmedabad",
      km: "(3.2 kms)",
    },
    {
      id: 6,
      img: Imgh,
      name: "Rest in Motel",
      category: "Hotel",
      star: "4.5",
      location: "Ahmedabad",
      km: "(3.2 kms)",
    },
  ]);

  const [OpenFilter, setOpenFilter] = useState(false);

  const [SelectedFilter, setSelectedFilter] = useState("All");

  const fliterCards =
    SelectedFilter === "All"
      ? Carddata
      : Carddata.filter((card) => card.category === SelectedFilter);

  return (
    <>

      <div className="flex mt-10 px-5">
        <div className="font-bold text-3xl ">
          Saved Places
          <div className="text-gray-500 text-lg ">6 Businessess Booked</div>
        </div>

        <div className="relative w-fit ml-auto">
          <button
            className="w-max-w text-center  p-2 bg-white rounded-2xl shadow-md flex  gap-2 cursor-pointer "
            onClick={() => setOpenFilter(!OpenFilter)}
          >
            <FiFilter className="mt-1.5" />
            Filter
          </button>
          {OpenFilter && (
            <div className="bg-white absolute z-10 right-0 mt-5 w-40 shadow-lg rounded-lg">
              <button
                onClick={() => {
                  setSelectedFilter("Restaurant");
                  setOpenFilter(false);
                }}
                className=" w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Restaurants
              </button>
              <button
                onClick={() => {
                  setSelectedFilter("Hotel");
                  setOpenFilter(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Hotels
              </button>
              <button
                onClick={() => {
                  setSelectedFilter("Cafe");
                  setOpenFilter(false);
                }}
                className=" w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Cafe
              </button>
              <button
                onClick={() => {
                  setSelectedFilter("All");
                  setOpenFilter(false);
                }}
                className=" w-full text-left px-4 mb-3 hover:bg-gray-100"
              >
                Clear Filter
              </button>
            </div>
          )}
        </div>
      </div>

      <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 pl-4 pb-8">
        {fliterCards.length > 0 ? (
          fliterCards.map((saved) => (
            <SavedPageCard key={saved.id} value={saved} />
          ))
        ) : (
          <p>No results Found</p>
        )}
      </div>
    </>
  );
};

export default SavedProfile;
