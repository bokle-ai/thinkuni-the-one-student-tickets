"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Share2,
} from "lucide-react";

const HeroCarousel = () => {
  const productImages = [
    {
      id: 1,
      src: "https://placehold.co/800x800",
      alt: "White t-shirt with Holi Hai graphic - front view",
    },
    {
      id: 2,
      src: "https://placehold.co/800x800",
      alt: "White t-shirt with Holi Hai graphic - model couple view",
    },
    {
      id: 3,
      src: "https://placehold.co/800x800",
      alt: "White t-shirt with Holi Hai graphic - single model view",
    },
    {
      id: 4,
      src: "https://placehold.co/800x800",
      alt: "White t-shirt with Holi Hai graphic - back view",
    },
    {
      id: 5,
      src: "https://placehold.co/800x800",
      alt: "White t-shirt with Holi Hai graphic - full outfit view",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [startIndex, setStartIndex] = useState(0);
  const maxVisibleThumbnails = 4;

  const goToImage = (index) => setCurrentIndex(index);
  const goToPrevious = () =>
    setCurrentIndex(
      currentIndex > 0 ? currentIndex - 1 : productImages.length - 1
    );
  const goToNext = () =>
    setCurrentIndex(
      currentIndex < productImages.length - 1 ? currentIndex + 1 : 0
    );
  const scrollThumbnailsUp = () =>
    startIndex > 0 && setStartIndex(startIndex - 1);
  const scrollThumbnailsDown = () =>
    startIndex + maxVisibleThumbnails < productImages.length &&
    setStartIndex(startIndex + 1);

  if (currentIndex < startIndex) setStartIndex(currentIndex);
  else if (currentIndex >= startIndex + maxVisibleThumbnails)
    setStartIndex(currentIndex - maxVisibleThumbnails + 1);

  return (
    <div className="flex flex-col md:flex-row gap-4 max-w-6xl overflow-hidden px-2 ">
      <div className="flex flex-col items-center justify-center w-full md:w-24 order-2 md:order-1">
        <button
          onClick={scrollThumbnailsUp}
          className="p-1 rounded-full bg-white shadow-md hover:bg-gray-100 mb-2"
        >
          <ChevronUp className="h-5 w-5" />
        </button>

        <div className="relative overflow-hidden lg:h-[320px] w-full md:w-24">
          <div
            className="flex flex-row md:flex-col transition-transform duration-300"
            style={{ transform: `translateY(-${startIndex * 80}px)` }}
          >
            {productImages.map((image, index) => (
              <div
                key={image.id}
                className={`shrink-0 cursor-pointer border-2 m-1 h-20 w-20 transition-all duration-200 ${
                  currentIndex === index
                    ? "border-brand/80"
                    : "border-transparent hover:border-gray-300"
                }`}
                onClick={() => goToImage(index)}
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={80}
                  height={80}
                  className="object-cover "
                />
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={scrollThumbnailsDown}
          className="p-1 rounded-full bg-white shadow-md hover:bg-gray-100 mt-2"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex-1 order-1 md:order-2">
        <div className="absolute top-3 left-3 z-10 bg-gray-800 text-white text-xs font-medium px-2 py-1">
          NEWSEASON
        </div>
        <div className="absolute top-3 right-3 z-10">
          <button className="bg-white rounded-full p-2 shadow-md hover:bg-gray-100">
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        <div className="relative overflow-hidden aspect-square">
          <motion.div
            className="flex h-full"
            animate={{
              x: `-${currentIndex * 100}%`,
              opacity: [0, 1],
              scale: [0.95, 1],
            }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {productImages.map((image) => (
              <div key={image.id} className="shrink-0 w-full h-full">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                  priority={image.id === productImages[currentIndex].id}
                />
              </div>
            ))}
          </motion.div>
        </div>

        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default HeroCarousel;
