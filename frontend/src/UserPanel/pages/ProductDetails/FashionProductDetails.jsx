import React from "react";
import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import HeroSection from "../../components/fashion/HeroSection";
import SubMenu from "../../components/fashion/SubMenu";
import FAQSection from "../../components/fashion/FashionFAQ";
import TermsAndConditions from "../../components/fashion/FashionTermsAndCondition";
import EventSlider from "../../components/fashion/UpcommingEvents";

const FashionProductDetails = () => {
  return (
    <div>
      <Header />    
        <div className="custom-container mx-auto">
          <HeroSection />
          <SubMenu />
          <TermsAndConditions />
          <FAQSection />
        </div>
      <EventSlider />
      <Footer />
    </div>
  );
};

export default FashionProductDetails;
