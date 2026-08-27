import React from "react";
import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import BannerSection from "../../components/food/BannerSection";
import TermsAndConditions from "../../components/food/FoodTerms&condition";
import FAQSection from "../../components/food/FoodFaq";
import EventSlider from "../../components/food/Upcoming";
import SpecialOfferBanner from "../../components/food/SpecialBanner";
import MenuDropdownWithModal from "../../components/food/MenuDropdown";
import RestaurantDropdown from "../../components/food/AboutRestaurantDropdown";
const FoodProductDetails = () => {
  return (
    <div>
      <Header />
      <div className="custom-container mx-auto ">
        <BannerSection />
        <div className="">
          <MenuDropdownWithModal />
          <RestaurantDropdown />
        </div>
        <SpecialOfferBanner />
        <TermsAndConditions />
        <FAQSection />
      </div>
      <EventSlider />
      <Footer />
    </div>
  );
};

export default FoodProductDetails;
