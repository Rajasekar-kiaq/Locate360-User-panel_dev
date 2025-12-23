import React from "react";
import { RestaurantHero } from "@pages/Service Management/Restaurant/Components/RestaurantHero";
import { RestaurantAboutFeatures } from "@/pages/Service Management/Restaurant/Components/RestaurantAboutFeatures";
import { RestaurantRating } from "@/pages/Service Management/Restaurant/Components/RestaurantRatings";
// import { RestaurantCustomerReview } from "@/pages/Service Management/Restaurant/Components/RestaurantCustomerreview";
import { RestaurantContactInfo } from "@/pages/Service Management/Restaurant/Components/RestaurantContactInfo";
import { RestaurantBusinessCard } from "@/pages/Service Management/Restaurant/Components/RestaurantBusinessCard";
import { RestaurantNavbar } from "@pages/Service Management/Restaurant/Components/RestaurantNavbar";


export const RestaurantDetailingPage = () => {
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