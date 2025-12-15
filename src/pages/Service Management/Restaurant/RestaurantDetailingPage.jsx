import React from "react";
import { RestaurantNavbar } from "./Components/RestaurantNavbar";
import { RestaurantHero } from "./Components/RestaurantHero";
import { AboutFeatures } from "./Components/AboutFeatures";
import { Rating } from "./Components/ratings";
import { CustomerReview } from "./Components/customerreview";
import { BusinessCard } from "./Components/BusinessCard";
import { ContactInfo } from "./Components/ContactInfo";

export const RestaurantDetailingPage = () => {
  return (
    <>
      <div className="">
        <RestaurantNavbar/>
        <RestaurantHero/>

        <main className="mx-10">
          <AboutFeatures/>
          <Rating/>
          <CustomerReview/>
          <BusinessCard/>
        </main>

        <footer className="mx-10 my-5">
          <ContactInfo/>
        </footer>
      </div>
    </>
  )
}