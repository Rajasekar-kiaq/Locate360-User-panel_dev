import About_Features from "./Restaurant/Components/About_Features";
import BusinessCard from "./Restaurant/Components/BusinessCard";
import ContactInfo from "./Restaurant/Components/contact";
import CustomerReview from "./Restaurant/Components/customerreview";
import Rating from "./Restaurant/Components/ratings";
import RestaurantHero from "./Restaurant/Components/RestaurantHero";
import RestaurantNavbar from "./Restaurant/Components/RestaurantNavbar";

const RestaurantDetailingPage = () => {
  return (
    <>
      <RestaurantNavbar />
      <div className="mx-5 shadow-2xl">
        <RestaurantHero />
      </div>
      <div>
        <About_Features />
      </div>
      <div className="m-5">
        <div className="bg-white rounded-2xl p-8">
          <Rating />
          <CustomerReview />
        </div>
        <div className="bg-white rounded-2xl p-8">
          <p className="text-3xl font-bold mb-2">
            <i class="ri-line-chart-line">
              </i> Similar Business
          </p>
          <div className="mt-4">
            <BusinessCard />
          </div>
        </div>
        <div className="m-8">
          <ContactInfo />
        </div>
      </div>
    </>
  );
};
export default RestaurantDetailingPage;
