import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from "react";
import FashionProductCard from "../../shared/FashionProductCard";
import { ShoppingBag } from "lucide-react";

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


export default function FashionCarousel(){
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
        name: "T-Shirt | Regular-fit | Unisex | Sleeveless",
        imageUrl: "https://placehold.co/600x400?font=roboto",
        price: 49.99,
        rating: 4.9,
        edition: "Basketball Edition",
        sizes: [7, 8, 9, 10, 11], // Individual product sizes
        highlightedSize: 10,
        colors: ["red", "green", "yellow"], // Colors per product
        brand : "Adidas"
      },
      {
        id: 2,
        name: "Hoodie | Oversized | Unisex | Long-sleeve",
        imageUrl: "https://placehold.co/600x400?font=roboto",
        price: 59.99,
        rating: 4.7,
        edition: "Winter Edition",
        sizes: [5, 6, 7, 8],
        highlightedSize: 7,
        colors: ["black", "blue"],
        brand : "Adidas"
      },
      {
        id: 3,
        name: "Pant | Jeans | Women | Slim-fit",
        imageUrl: "https://placehold.co/600x400?font=roboto",
        price: 39.99,
        rating: 4.5,
        sizes: [30, 32, 34, 36],
        highlightedSize: 32,
        colors: ["blue", "gray"],
        brand : "Adidas"
      },
      {
        id: 4,
        name: "Shirt | Casual | Men | Long-sleeve",
        imageUrl: "https://placehold.co/600x400?font=roboto",
        price: 45.99,
        rating: 4.8,
        edition: "Casual Wear",
        sizes: [38, 40, 42],
        highlightedSize: 40,
        colors: ["white", "black"],
        brand : "Adidas"
      },
    ]);


    return (
      <section className="mt-6 sm:mt-10 md:mt-14 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-[anton] uppercase relative ml-14">
               <ShoppingBag size={24} className="inline-block mr-2" />Fashion
              <span className="block h-1 w-16 bg-[#Fd9800] mt-2"></span>
            </h2>
            
            <Link to="/fashion" className="text-md font-[anton] text-brand hover:underline mr-14">View All</Link>
          </div>
          
          <div className="relative px-8">
            <Slider {...settings}>
              {data.map((data, index) => (
                <FashionProductCard key={index} data={data} />
              ))}
            </Slider>
          </div>
        </div>
      </section>

    )
}