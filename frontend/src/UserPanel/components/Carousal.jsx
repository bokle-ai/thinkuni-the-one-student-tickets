import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    {
      title: `Your Marketplace for`,
      titleHighlight: `Everything`,
      description:
        "Fashion, food, careers, and more — all in one place. Discover deals, find opportunities, and explore the lifestyle you deserve.",
      image: "/api/placeholder/1200/600",

    },
  ];

  // Create an array with duplicated first and last slides for infinite effect
  const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]];

  const handleTransitionEnd = useCallback(() => {
    setIsTransitioning(false);
    if (currentSlide >= slides.length) {
      setCurrentSlide(0);
    } else if (currentSlide < 0) {
      setCurrentSlide(slides.length - 1);
    }
  }, [currentSlide, slides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isTransitioning) {
        setIsTransitioning(true);
        setCurrentSlide((prev) => prev + 1);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [isTransitioning]);

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => prev - 1);
    }
  };

  // Calculate the transform position including the buffer slides
  const getTransformValue = () => {
    const baseTransform = -(currentSlide + 1) * 100;
    return `translateX(${baseTransform}%)`;
  };

  return (
    <div className="relative w-full h-[400px] overflow-hidden">
      {/* Slides */}
      <div
        className="flex h-full"
        style={{
          transform: getTransformValue(),
          transition: isTransitioning ? "transform 500ms ease-in-out" : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {extendedSlides.map((slide, index) => (
          <div key={index} className="w-full h-full flex-shrink-0 relative">
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-center justify-center">
              <div className="text-center py-4 sm:py-8 md:py-12 px-4 sm:px-6">
                <h2 className="text-3xl sm:text-4xl md:text-5xl leading-tight mb-4 font-[anton] uppercase">
                  {slide.title} <span className="text-brand">{slide.titleHighlight}</span>
                </h2>
                <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
                  {slide.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 transition-colors"
        disabled={isTransitioning}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 transition-colors"
        disabled={isTransitioning}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isTransitioning) {
                setIsTransitioning(true);
                setCurrentSlide(index);
              }
            }}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentSlide === index ||
              (currentSlide === slides.length && index === 0) ||
              (currentSlide === -1 && index === slides.length - 1)
                ? "bg-white"
                : "bg-white bg-opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;
