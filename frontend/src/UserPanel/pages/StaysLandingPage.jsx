import React from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import Cooking from "./cooking";
import { useState } from "react";
import HeroSection from "../sections/entertainmentPage/HeroSection";
import AddBanner from "../sections/entertainmentPage/AddBanner";
import StaysLayout from "../sections/staysPage/StaysLayout";



const StaysLandingPage = () => {
  const [featureFlags, setFeatureFlags] = useState(true);
  return (
        <div className="min-h-screen  ">
          <Header />
          {
            featureFlags ? (
              <>
                <HeroSection />
                <div className="custom-container mx-auto  ">
                  <StaysLayout />
                  <AddBanner />
                </div>
              </>
            ) : (
              <>
               <Cooking/>
              </>
            )
          }
         
          <Footer />
        </div>
  );

};

export default StaysLandingPage;
