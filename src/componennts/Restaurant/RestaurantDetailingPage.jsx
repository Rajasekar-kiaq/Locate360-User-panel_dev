import React from "react";
import { RestaurantHero } from "@/componennts/Restaurant/Components/RestaurantHero";
import { RestaurantAboutFeatures } from "@/componennts/Restaurant/Components/RestaurantAboutFeatures";
import { RestaurantRating } from "@/componennts/Restaurant/Components/RestaurantRatings";
// import { RestaurantCustomerReview } from "@/pages/Service Management/Restaurant/Components/RestaurantCustomerreview";
import { RestaurantContactInfo } from "@/componennts/Restaurant/Components/RestaurantContactInfo";
import { RestaurantBusinessCard } from "@/componennts/Restaurant/Components/RestaurantBusinessCard";
import { RestaurantNavbar } from "@/componennts/Restaurant/Components/RestaurantNavbar";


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