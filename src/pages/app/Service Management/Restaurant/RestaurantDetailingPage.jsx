import React from "react";
import { RestaurantHero } from "@/components/Restaurant/RestaurantHero";
import { RestaurantAboutFeatures } from "@/components/Restaurant/RestaurantAboutFeatures";
import { RestaurantRating } from "@/components/Restaurant/RestaurantRatings";
// import { RestaurantCustomerReview } from "@/pages/Service Management/Restaurant/Components/RestaurantCustomerreview";
import { RestaurantContactInfo } from "@/components/Restaurant/RestaurantContactInfo";
import { RestaurantBusinessCard } from "@/components/Restaurant/RestaurantBusinessCard";
import { RestaurantNavbar } from "@/components/Restaurant/RestaurantNavbar";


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