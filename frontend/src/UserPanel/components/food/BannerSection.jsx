import React from "react";
import DetailCard from "./DetailCard";
import DateReservation from "./DateResevervation";
import OfferTable from "./Offertable";
import SliderComponent from "./restaurantImageCarousal";
import ImageCarousel from "./restaurantImageCarousal";

const BannerSection = () => {
  const images = [
    "https://placehold.co/600x400/orange/white",
    "https://placehold.co/600x400/red/orange",
    "https://placehold.co/600x400/blue/red",
  ];
  return (
    <section className="  py-8">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left column: Restaurant images */}
        <div className="w-full lg:w-2/3">
          <ImageCarousel images={images} />

          {/* Offers table below the slider */}
          <div className="mt-4">
            <OfferTable />
          </div>
        </div>

        {/* Right column: Restaurant details and reservation */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          {/* Restaurant details */}
          <div className="px-4 rounded">
            <DetailCard />
          </div>

          {/* Reservation component */}
          <div>
            <DateReservation />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
