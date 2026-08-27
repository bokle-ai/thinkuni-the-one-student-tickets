import React from "react";
import BannerImg from "./BannerImg";
import DetailCard from "./DetailCard";

const BannerSection = ({data}) => {
  const  image  = data.featuredImage; 
  const detailCard ={
    eventName : data.eventName,
    eventTag : data.eventTag,
    venueNotDecided : data.eventLocation.venueNotDecided,
    eventLocation : data.eventLocation.place,
    eventDate : data.eventDate.startDate,
    ticketTypes : data.ticketTypes[0],
    isOfferProvided : data.isOfferProvided
  }
  return (
    <section className=" py-8 ">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Banner Image */}
        <div className="w-full lg:w-2/3">
          <BannerImg image={image} />
        </div>

        {/* Event Details Card */}
        <div className="w-full flex flex-col gap-4 lg:w-1/3">
          <DetailCard detailCard={detailCard} />
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
