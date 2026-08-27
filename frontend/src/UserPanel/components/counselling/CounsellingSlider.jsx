import { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const educationData = [
  {
    images: [
      "https://placehold.co/600x400/orange/white",
      "https://via.placeholder.com/400x300.png?text=Restaurant+1+Interior",
    ],
  },
  {
    images: [
      "https://placehold.co/600x400/red/white",
      "https://via.placeholder.com/400x300.png?text=Restaurant+2+Interior",
    ],
  },
  {
    images: [
      "https://placehold.co/600x400/green/white",
      "https://via.placeholder.com/400x300.png?text=Restaurant+3+Interior",
    ],
  },
];

const CounsellingSlider = () => {
  const [currentRestaurantIndex, setCurrentRestaurantIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for prev

  const handleNextRestaurant = () => {
    setDirection(1);
    setCurrentRestaurantIndex(
      (prevIndex) => (prevIndex + 1) % educationData.length
    );
  };

  const handlePrevRestaurant = () => {
    setDirection(-1);
    setCurrentRestaurantIndex(
      (prevIndex) =>
        (prevIndex - 1 + educationData.length) % educationData.length
    );
  };

  return (
    <div className="relative w-full xl:min-w-[700px] h-96 bg-gray-200 overflow-hidden rounded-lg">
      <div className="relative w-full xl:h-96 ">
        <AnimatePresence custom={direction} mode="wait">
          <motion.img
            key={currentRestaurantIndex}
            src={educationData[currentRestaurantIndex].images[0]}
            alt="Restaurant"
            className="absolute w-full h-full object-cover rounded-lg"
            initial={{ x: direction * 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -direction * 100, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>

      <button
        onClick={handlePrevRestaurant}
        className="absolute left-4 bottom-1/2 transform translate-y-1/2 w-10 h-10 bg-gray-800 bg-opacity-50 text-white rounded-full flex items-center justify-center"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={handleNextRestaurant}
        className="absolute right-4 bottom-1/2 transform translate-y-1/2 w-10 h-10 bg-gray-800 bg-opacity-50 text-white rounded-full flex items-center justify-center"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
};

export default CounsellingSlider;
