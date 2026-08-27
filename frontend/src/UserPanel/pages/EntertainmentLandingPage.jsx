import {useState,useEffect }from "react";
import Header from "../shared/Header";
import HeroSection from "../sections/entertainmentPage/HeroSection";
import Footer from "../shared/Footer";
import AddBanner from "../sections/entertainmentPage/AddBanner";
import EventsLayout from "../sections/entertainmentPage/EventsLayout";
import PreLoader from "../shared/PreLoader";
const EntertainmentLandingPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 900);
  })
  return (
    <div className="min-h-screen  ">
      <Header />
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center  z-50">
          <PreLoader />
        </div>
      )}

      <div
        className={`${
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
        }`}
      >
        <HeroSection />
      </div>


      <div className={`custom-container mx-auto ${
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
        }`}>
        <EventsLayout />
        <AddBanner />
      </div>
      <Footer />
    </div>
  );
};

export default EntertainmentLandingPage;
