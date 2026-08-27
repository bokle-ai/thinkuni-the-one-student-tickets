import { TrendingUp, Star, } from "lucide-react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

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

export default function TrendingNow({ trendingItems }) {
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

  return (
    <section className="mt-6 sm:mt-10 md:mt-14 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-[anton] uppercase flex items-center gap-2 ml-8">
              <TrendingUp className="text-[#Fd9800]" />
              Trending Now
              <span className="bg-red-500 text-white text-sm px-2 py-1 rounded-full ml-2">Hot</span>
            </h2>
            <p className="text-gray-600 mt-1">What everyone's buzzing about right now</p>
          </div>
        </div>
        
        <div className="relative px-8">
          <Slider {...settings}>
            {trendingItems.map((item, idx) => (
              <div key={idx} className="px-3 pb-4 focus:outline-none">
                <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer border border-gray-100 h-full flex flex-col">
                  <div className="relative h-40 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <div className="text-white font-medium line-clamp-1">{item.title}</div>
                    </div>
                    
                    {item.badge && (
                      <div className="absolute top-3 left-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.badge === "New" ? "bg-blue-100 text-blue-800" : 
                          item.badge === "Hot" ? "bg-red-100 text-red-800" : 
                          item.badge === "Trending" ? "bg-purple-100 text-purple-800" : 
                          "bg-gray-100 text-gray-800"
                        }`}>
                          {item.badge}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4 flex-grow flex flex-col">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-gray-500 uppercase tracking-wider">{item.category}</span>
                      <div className="flex items-center text-amber-400">
                        <Star size={14} className="fill-current" />
                        <span className="text-xs ml-1 font-medium">{item.rating}</span>
                      </div>
                    </div>
                    
                    <div className="mt-auto">
                      <div className="flex justify-between items-center">
                        <div className="font-semibold text-gray-900">{item.price}</div>
                        <div className="text-xs text-gray-500 flex items-center">
                          <TrendingUp size={14} className="mr-1 text-green-500" />
                          <span>{item.sales}+ bought</span>
                        </div>
                      </div>
                    </div>
                    
                    <button className="mt-3 w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-1">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 20C9 21.1 8.1 22 7 22C5.9 22 5 21.1 5 20C5 18.9 5.9 18 7 18C8.1 18 9 18.9 9 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M20 20C20 21.1 19.1 22 18 22C16.9 22 16 21.1 16 20C16 18.9 16.9 18 18 18C19.1 18 20 18.9 20 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M5 20V4H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M5 4L7 14H18L21 7H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}