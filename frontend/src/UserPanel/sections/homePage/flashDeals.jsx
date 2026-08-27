import { Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function FlashDeals( {flashDeals}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const itemsPerPage = 4;
  const totalSlides = Math.ceil(flashDeals.length / itemsPerPage);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };


  const currentItems = () => {
    const startIndex = currentSlide * itemsPerPage;
    return flashDeals.slice(startIndex, startIndex + itemsPerPage);
  };

  return (
    <div className="mt-6 sm:mt-10 md:mt-14">
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-gray-500 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-[anton] uppercase flex items-center gap-2">
                <Clock className="animate-pulse" />
                Flash Deals
              </h2>
              <p className="mt-1 text-md">Limited-time offers. Grab them before they're gone!</p>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-sm hidden sm:block">
                {currentSlide + 1} / {totalSlides}
              </span>
              <button 
                className="p-2 border border-white/30 rounded-full hover:bg-white/10 transition"
                onClick={prevSlide}
                aria-label="Previous deals"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                className="p-2 border border-white/30 rounded-full hover:bg-white/10 transition"
                onClick={nextSlide}
                aria-label="Next deals"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {currentItems().map((deal, idx) => (
              <div key={idx} className="bg-[#fd9800] backdrop-blur-sm rounded-xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer border border-white/20">
                <div className="h-40 relative overflow-hidden">
                  <img src={deal.image} alt={deal.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                    {deal.discount}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium text-lg truncate">{deal.title}</h3>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full">{deal.category}</span>
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <span className="font-bold text-lg">{deal.price}</span>
                      <span className="text-sm line-through opacity-70 ml-2">{deal.originalPrice}</span>
                    </div>
                    <div className="flex items-center text-xs font-medium bg-white/20 px-2 py-1 rounded-full">
                      <Clock size={12} className="mr-1" />
                      {deal.timeLeft} left
                    </div>
                  </div>
                  <button className="w-full py-2 bg-white text-red-500 rounded-lg font-medium hover:bg-white/90 transition">
                    Grab Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center mt-8 gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 rounded-full ${index === currentSlide ? 'bg-white' : 'bg-white/30'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}