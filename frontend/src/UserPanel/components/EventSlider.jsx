import React from "react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  ChevronLeft,
  Clock,
  MapPin,
  CircleChevronDown,
} from "lucide-react";
import SubHeading from "../shared/SubHeading";

const EventCard = ({ title, date, time, venue, price, imageUrl }) => (
  <div className="min-w-[220px] sm:min-w-[280px] bg-white rounded-lg shadow-md overflow-hidden">
    <img
      src={imageUrl}
      alt={title}
      className="w-full h-28 sm:h-36 object-cover"
    />
    <div className="p-2 sm:p-3">
      <h3 className="font-semibold text-sm sm:text-lg mb-1">{title}</h3>
      <div className="flex items-center gap-2 text-gray-600 text-xs sm:text-sm mb-1">
        <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
        <span>
          {date} | {time}
        </span>
      </div>
      <div className="flex items-center gap-2 text-gray-600 text-xs sm:text-sm mb-3">
        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
        <span>{venue}</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="font-bold text-xs sm:text-base">₹{price} onwards</span>
        <Link
          to="/buy-tickets"
          className="px-2 py-1 text-blue-600 border border-blue-600 rounded text-xs sm:text-sm hover:bg-blue-50"
        >
          Buy Now
        </Link>
      </div>
    </div>
  </div>
);

const EventSlider = () => {
  const events = [
    {
      title: "Rang De Basanti - Season 3",
      date: "March 14",
      time: "8AM",
      venue: "YMCA Royapettah, Chennai",
      price: "649",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Chennai Comic Con 2025",
      date: "February 8 - 9",
      time: "11AM - 8PM",
      venue: "Chennai Trade Centre, Chennai",
      price: "899",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Shreya Ghoshal Live - All Hearts Tour | Chennai",
      date: "March 1",
      time: "Gates open at 5PM",
      venue: "YMCA Ground, Nandanam, Chennai",
      price: "999",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Shreya Ghoshal Live - All Hearts Tour | Chennai",
      date: "March 1",
      time: "Gates open at 5PM",
      venue: "YMCA Ground, Nandanam, Chennai",
      price: "999",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Shreya Ghoshal Live - All Hearts Tour | Chennai",
      date: "March 1",
      time: "Gates open at 5PM",
      venue: "YMCA Ground, Nandanam, Chennai",
      price: "999",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Shreya Ghoshal Live - All Hearts Tour | Chennai",
      date: "March 1",
      time: "Gates open at 5PM",
      venue: "YMCA Ground, Nandanam, Chennai",
      price: "999",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Shreya Ghoshal Live - All Hearts Tour | Chennai",
      date: "March 1",
      time: "Gates open at 5PM",
      venue: "YMCA Ground, Nandanam, Chennai",
      price: "999",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Shreya Ghoshal Live - All Hearts Tour | Chennai",
      date: "March 1",
      time: "Gates open at 5PM",
      venue: "YMCA Ground, Nandanam, Chennai",
      price: "999",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Shreya Ghoshal Live - All Hearts Tour | Chennai",
      date: "March 1",
      time: "Gates open at 5PM",
      venue: "YMCA Ground, Nandanam, Chennai",
      price: "999",
      imageUrl: "/api/placeholder/400/200",
    },
    {
      title: "Shreya Ghoshal Live - All Hearts Tour | Chennai",
      date: "March 1",
      time: "Gates open at 5PM",
      venue: "YMCA Ground, Nandanam, Chennai",
      price: "999",
      imageUrl: "/api/placeholder/400/200",
    },
  ];

  const scrollLeft = () => {
    document.getElementById("slider").scrollLeft -= 250;
  };

  const scrollRight = () => {
    document.getElementById("slider").scrollLeft += 250;
  };

  return (
    <div className="w-full max-w-7xl my-8 sm:my-12 mx-auto p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:px-6 px-2 my-2 sm:my-4">
          <SubHeading fontSize="text-2xl" text="Featured Products" />
          {/* <CircleChevronDown className="w-4 h-4 sm:w-6 sm:h-6 text-gray-700" /> */}
        </div>
        <Link
          to="/all-events"
          className="px-2 py-1 sm:px-3 sm:py-1 font-medium text-xs sm:text-base rounded border bg-white text-gray-600 border-gray-300 hover:border-brand hover:text-brand"
        >
          View More
        </Link>
      </div>

      {/* Slider */}
      <div className="relative">
        {/* Left Button */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 sm:p-2 shadow-md hover:bg-gray-50"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div
          id="slider"
          className="flex gap-2 sm:gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>

        {/* Right Button */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 sm:p-2 shadow-md hover:bg-gray-50"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </div>
  );
};

export default EventSlider;
