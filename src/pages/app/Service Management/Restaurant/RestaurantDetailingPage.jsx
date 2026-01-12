import React from "react";
import { RestaurantHero } from "@/componennts/Restaurant/RestaurantHero";
import { RestaurantAboutFeatures } from "@/componennts/Restaurant/RestaurantAboutFeatures";
import { RestaurantRating } from "@/componennts/Restaurant/RestaurantRatings";
// import { RestaurantCustomerReview } from "@/pages/Service Management/Restaurant/Components/RestaurantCustomerreview";
import { RestaurantContactInfo } from "@/componennts/Restaurant/RestaurantContactInfo";
import { RestaurantBusinessCard } from "@/componennts/Restaurant/RestaurantBusinessCard";
import { RestaurantNavbar } from "@/componennts/Restaurant/RestaurantNavbar";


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