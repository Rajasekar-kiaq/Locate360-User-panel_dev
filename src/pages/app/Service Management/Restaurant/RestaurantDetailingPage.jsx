import React from "react";
import { RestaurantHero } from "@/components/restaurant/RestaurantHero";
import { RestaurantAboutFeatures } from "@/components/restaurant/RestaurantAboutFeatures";
import { RestaurantRating } from "@/components/restaurant/RestaurantRatings";
// import { RestaurantCustomerReview } from "@/pages/Service Management/Restaurant/Components/RestaurantCustomerreview";
import { RestaurantContactInfo } from "@/components/restaurant/RestaurantContactInfo";
import { RestaurantBusinessCard } from "@/components/restaurant/RestaurantBusinessCard";
import { RestaurantNavbar } from "@/components/restaurant/RestaurantNavbar";


const RestaurantDetailingPage = () => {
  return (
    <>
      <div className="">
        <RestaurantNavbar/>
        <RestaurantHero/>

        <main className="mx-10">
          <RestaurantAboutFeatures/>
          <RestaurantRating/>
          {/* <RestaurantCustomerReview/> */}
          <RestaurantBusinessCard/>
        </main>

        <footer className="mx-10 my-5">
          <RestaurantContactInfo/>
        </footer>
      </div>
    </>
  )
}

export default RestaurantDetailingPage;