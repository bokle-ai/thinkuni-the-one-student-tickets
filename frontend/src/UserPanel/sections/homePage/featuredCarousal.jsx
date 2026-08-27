import { Star } from "lucide-react";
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


const Rating = ({ rating = 5 }) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        size={14} 
        className={i < rating ? "text-amber-400 fill-amber-400" : "text-gray-300 fill-gray-300"} 
      />
    ))}
    <span className="ml-1 text-xs font-medium text-gray-600">{rating.toFixed(1)}</span>
  </div>
);


const Price = ({ regular, sale }) => {
  if (sale) {
    return (
      <div className="flex items-center gap-2">
        <span className="font-medium text-red-600">{sale}</span>
        <span className="text-sm text-gray-500 line-through">{regular}</span>
      </div>
    );
  }
  return <span className="font-medium text-gray-900">{regular}</span>;
};

export default function FeaturedProducts({ featuredItems }) {
  const settings = {
    infinite: false,
    speed: 500,
    slidesToShow: 5,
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
    <section className="mt-6 sm:mt-10 md:mt-14 px-4 sm:px-6 bg-gray-50 py-4">
      <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-8">
            <h2 className="text-2xl md:text-3xl font-[anton] uppercase relative">
              <Star className="inline-block mr-2"/>Featured Items
              <span className="block h-1 w-16 bg-[#Fd9800] mt-2"></span>
            </h2>
          </div>
        
        <div className="relative px-8">
          <Slider {...settings}>
            {featuredItems.map((product, idx) => (
              <div key={idx} className="px-3 pb-4 focus:outline-none ">
                <div className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 h-full flex flex-col">
                  <div className="relative aspect-w-1 aspect-h-1 bg-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-cover object-center" 
                    />
                    {product.badge && (
                      <div className="absolute top-3 left-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          product.badge === "New" ? "bg-blue-100 text-blue-800" : 
                          product.badge === "Sale" ? "bg-red-100 text-red-800" : 
                          product.badge === "Best Seller" ? "bg-amber-100 text-amber-800" : 
                          "bg-gray-100 text-gray-800"
                        }`}>
                          {product.badge}
                        </span>
                      </div>
                    )}
                    {product.discount && (
                      <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
                        {product.discount}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4 flex-grow flex flex-col">
                    <div className="mb-1">
                      <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{product.category}</span>
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 flex-grow">{product.title}</h3>
                    <div className="mt-2 mb-2">
                      <Rating rating={product.rating || 5} />
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <Price regular={product.price} sale={product.salePrice} />
                      <button className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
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