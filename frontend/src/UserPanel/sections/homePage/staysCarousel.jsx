import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from "react";
import StaysProductCard from "../../shared/StaysProductCard";
import { Home } from "lucide-react";

const NextArrow = ({ onClick }) => {
    return (
      <button
        className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-full w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center z-10 focus:outline-none"
        onClick={onClick}
        aria-label="Next slide"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    );
  };

const PrevArrow = ({ onClick }) => {
    return (
        <button
        className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-full w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center z-10 focus:outline-none"
        onClick={onClick}
        aria-label="Previous slide"
        >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        </button>
    );
};


export default function StaysCarousel(){
  const settings = {
      infinite: false,
      speed: 500,
      slidesToShow: 4,
      slidesToScroll: 1,
      nextArrow: <NextArrow />,
      prevArrow: <PrevArrow />,
      responsive: [
        { breakpoint: 1280, settings: { slidesToShow: 4 } },
        { breakpoint: 1024, settings: { slidesToShow: 3 } },
        { breakpoint: 768, settings: { slidesToShow: 2 } },
        { breakpoint: 480, settings: { slidesToShow: 1 } },
      ],
  };

  const data = [
    {
      id: "acc001",
      name: "Sunshine Girls Hostel",
      type: "Hostel",
      imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.3",
      price: "8,500",
      location: "Koramangala, Bangalore",
      gender: "Female Only",
      occupancy: "2 & 3 Sharing",
      amenities: ["WiFi", "AC", "Laundry", "Food", "Power Backup", "CCTV"],
      offers: "First month ₹1000 off"
    },
    {
      id: "acc002",
      name: "Urban Nest PG",
      type: "PG",
      imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.7",
      price: "12,000",
      location: "HSR Layout, Bangalore",
      gender: "Co-ed",
      occupancy: "Single",
      amenities: ["WiFi", "AC", "Food", "Gym", "TV Room", "Housekeeping"],
      offers: null
    },
    {
      id: "acc003",
      name: "The Comfort Zone",
      type: "Coliving",
      imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.5",
      price: "15,000",
      location: "Indiranagar, Bangalore",
      gender: "Any Gender",
      occupancy: "Single & Sharing",
      amenities: ["WiFi", "AC", "Food", "Swimming Pool", "Game Room", "Workspace"],
      offers: "Book now pay later"
    },
    {
      id: "acc004",
      name: "Budget Boys PG",
      type: "PG",
      imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "3.9",
      price: "7,000",
      location: "BTM Layout, Bangalore",
      gender: "Male Only",
      occupancy: "3 & 4 Sharing",
      amenities: ["WiFi", "Food", "Power Backup"],
      offers: "No security deposit"
    },
    {
      id: "acc005",
      name: "Campus Connect Hostel",
      type: "Hostel",
      imageUrl: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.2",
      price: "9,500",
      location: "Yelahanka, Bangalore",
      gender: "Female Only",
      occupancy: "2 & 3 Sharing",
      amenities: ["WiFi", "Food", "Library", "Transport", "CCTV", "Study Room"],
      offers: "Student discount"
    },
    {
      id: "acc006",
      name: "Executive Living Spaces",
      type: "Coliving",
      imageUrl: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      rating: "4.8",
      price: "18,000",
      location: "Whitefield, Bangalore",
      gender: "Co-ed",
      occupancy: "Single",
      amenities: ["WiFi", "AC", "Food", "Gym", "Swimming Pool", "Parking", "Housekeeping", "Theatre Room"],
      offers: "Free first week"
    }
  ];

  return (
    <section className="mt-6 sm:mt-10 md:mt-14 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-[anton] uppercase relative ml-14">
            <Home size={24} className="inline-block mr-2" />Stays
            <span className="block h-1 w-16 bg-[#Fd9800] mt-2"></span>
          </h2>
          
          <Link to="/fashion" className="text-md font-[anton] text-brand hover:underline mr-14">View All</Link>
        </div>
        
        <div className="relative px-8">
          <Slider {...settings}>
            {data.map((data, index) => (
              <StaysProductCard key={index} data={data} />
            ))}
          </Slider>
        </div>
      </div>
    </section>

  )
}