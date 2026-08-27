import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from "react";
import EducationProductCard from "../../shared/EducationProductCard";
import { BookOpen } from "lucide-react";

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


export default function EducationCarousel(){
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
  const [data, setData] = useState([
    {
      id: 1,
      name: 'Web Development Bootcamp',
      imageUrl: 'https://placehold.co/600x400/png',
      price: 49.99,
      rating: 4.7,
      level: 'Beginner',
      instructor: 'John Doe',
    },
    {
      id: 2,
      name: 'Data Science Masterclass',
      imageUrl: 'https://placehold.co/600x400/png',
      price: 59.99,
      rating: 4.8,
      level: 'Advanced',
      instructor: 'Dr. Liam Morgan',
    },
    {
      id: 3,
      name: 'Graphic Design Essentials',
      imageUrl: 'https://placehold.co/600x400/png',
      price: 39.99,
      rating: 4.6,
      level: 'Intermediate',
      instructor: 'Emily Carter',
    },
    {
      id: 4,
      name: 'Python for Beginners',
      imageUrl: 'https://placehold.co/600x400/png',
      price: 29.99,
      rating: 4.5,
      level: 'Beginner',
      instructor: 'Alex Brown',
    },
    {
      id: 5,
      name: 'Digital Marketing Strategies',
      imageUrl: 'https://placehold.co/600x400/png',
      price: 49.99,
      rating: 4.9,
      level: 'Advanced',
      instructor: 'Sophia Lee',
    },
    {
      id: 6,
      name: 'Web Development Bootcamp',
      imageUrl: 'https://placehold.co/600x400/png',
      price: 49.99,
      rating: 4.7,
      level: 'Beginner',
      instructor: 'John Doe',
    },
    {
      id: 7,
      name: 'Data Science Masterclass',
      imageUrl: 'https://placehold.co/600x400/png',
      price: 59.99,
      rating: 4.8,
      level: 'Advanced',
      instructor: 'Dr. Liam Morgan',
    },
    {
      id: 8,
      name: 'Graphic Design Essentials',
      imageUrl: 'https://placehold.co/600x400/png',
      price: 39.99,
      rating: 4.6,
      level: 'Intermediate',
      instructor: 'Emily Carter',
    },
  ]);

    return (
      <section className="mt-6 sm:mt-10 md:mt-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-[anton] uppercase relative ml-14">
              <BookOpen size={24} className="inline-block mr-2" />Education
              <span className="block h-1 w-16 bg-[#Fd9800] mt-2"></span>
            </h2>
            
            <Link to="/fashion" className="text-md font-[anton] text-brand hover:underline mr-14">View All</Link>
          </div>
          
          <div className="relative px-8">
            <Slider {...settings}>
              {data.map((data, index) => (
                <EducationProductCard key={index} data={data} />
              ))}
            </Slider>
          </div>
        </div>
      </section>

    )
}