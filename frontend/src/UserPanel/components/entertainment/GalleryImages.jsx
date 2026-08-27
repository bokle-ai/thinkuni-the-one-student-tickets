import React, { useState } from "react";
import Title from "../../shared/Title";
import { motion, AnimatePresence } from "framer-motion"; // For animations

// const GalleryImages = ({data}) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [direction, setDirection] = useState(0); // Track animation direction
//   const [images, setImages] = useState(data.gallery);

//   const handleImageClick = (index) => {
//     setIsOpen(true);
//     setCurrentImageIndex(index);
//   };

//   const navigate = (newIndex) => {
//     setDirection(newIndex > currentImageIndex ? 1 : -1);
//     setCurrentImageIndex(newIndex);
//   };

//   const handleNext = () => {
//     navigate(currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1);
//   };

//   const handlePrev = () => {
//     navigate(currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1);
//   };

//   const handleClose = () => setIsOpen(false);

//   // Animation variants
//   const variants = {
//     enter: (direction) => ({
//       x: direction > 0 ? 1000 : -1000,
//       opacity: 0
//     }),
//     center: {
//       x: 0,
//       opacity: 1
//     },
//     exit: (direction) => ({
//       x: direction < 0 ? 1000 : -1000,
//       opacity: 0
//     })
//   };

//   // Get dynamic grid layout based on image count
//   const getGridLayout = () => {
//     switch(images.length) {
//       case 1:
//         return "grid grid-cols-1 gap-2";
//       case 2:
//         return "grid grid-cols-1 sm:grid-cols-2 gap-2";
//       case 3:
//         return "grid grid-cols-1 sm:grid-cols-3 gap-2";
//       default:
//         return "grid grid-cols-1 sm:grid-cols-5 sm:grid-rows-6 gap-2 sm:h-[500px]";
//     }
//   };

//   // Get individual image layout based on position and total count
//   const getImageClassName = (index) => {
//     if (images.length <= 3) {
//       return "h-64 sm:h-auto cursor-pointer";
//     }

//     switch(index) {
//       case 0:
//         return "sm:col-span-3 sm:row-span-3 h-64 sm:h-auto cursor-pointer";
//       case 1:
//         return "sm:col-span-2 sm:row-span-3 sm:col-start-4 h-64 sm:h-auto cursor-pointer";
//       case 2:
//         return "sm:col-span-2 sm:row-span-3 sm:row-start-4 h-64 sm:h-auto cursor-pointer";
//       case 3:
//         return "sm:col-span-3 sm:row-span-3 sm:col-start-3 sm:row-start-4 h-64 sm:h-auto cursor-pointer";
//       default:
//         return "h-64 sm:h-auto cursor-pointer"; // Fallback
//     }
//   };

//   return (
//     <>
//       <Title fontSize="text-2xl" text="Gallery" />
//       <div className="bg-white w-full lg:w-2/3 rounded-lg py-4">
//         {/* Dynamic Grid */}
//         <div className={getGridLayout()}>
//           {images.map((image, index) => (
//             <div 
//               key={index}
//               className={getImageClassName(index)}
//               onClick={() => handleImageClick(index)}
//             >
//               <img
//                 src={image}
//                 alt={`Event ${index + 1}`}
//                 className="w-full h-full object-cover rounded-lg"
//               />
//             </div>
//           ))}
//         </div>

//         {/* Animated Carousel Modal */}
//         {isOpen && (
//           <div className="fixed inset-0 bg-black/90 z-50 flex items-center">
//             <div className="relative w-full max-w-4xl mx-auto">
//               <button
//                 onClick={handleClose}
//                 className="absolute -top-12 right-0 text-white z-50"
//               >
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>

//               <div className="relative h-56 overflow-hidden rounded-lg md:h-96">
//                 <AnimatePresence custom={direction} initial={false}>
//                   <motion.div
//                     key={currentImageIndex}
//                     custom={direction}
//                     variants={variants}
//                     initial="enter"
//                     animate="center"
//                     exit="exit"
//                     transition={{ type: "tween", ease: "easeInOut", duration: 0.5 }}
//                     className="absolute inset-0"
//                   >
//                     <img
//                       src={images[currentImageIndex]}
//                       alt={`Slide ${currentImageIndex + 1}`}
//                       className="w-full h-full object-contain"
//                     />
//                   </motion.div>
//                 </AnimatePresence>
//               </div>

//               {images.length > 1 && (
//                 <>
//                   <button
//                     onClick={handlePrev}
//                     className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50"
//                   >
//                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                     </svg>
//                   </button>
//                   <button
//                     onClick={handleNext}
//                     className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50"
//                   >
//                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                     </svg>
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };


const GalleryImages = ({data}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [direction, setDirection] = useState(0); // Track animation direction
  const [images, setImages] = useState(data.gallery);

  // Limit displayed images to 4 for the grid
  const displayedImages = images.slice(0, 4);
  const hasMoreImages = images.length > 4;

  const handleImageClick = (index) => {
    setIsOpen(true);
    setCurrentImageIndex(index);
  };

  const navigate = (newIndex) => {
    setDirection(newIndex > currentImageIndex ? 1 : -1);
    setCurrentImageIndex(newIndex);
  };

  const handleNext = () => {
    navigate(currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1);
  };

  const handlePrev = () => {
    navigate(currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1);
  };

  const handleClose = () => setIsOpen(false);

  // Animation variants
  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };


  const getGridLayout = () => {
    switch(displayedImages.length) {
      case 1:
        return "grid grid-cols-1 gap-2";
      case 2:
        return "grid grid-cols-1 sm:grid-cols-2 gap-2";
      case 3:
        return "grid grid-cols-1 sm:grid-cols-3 gap-2";
      default:
        return "grid grid-cols-1 sm:grid-cols-5 sm:grid-rows-6 gap-2 sm:h-[500px]";
    }
  };


  const getImageClassName = (index) => {

    if (displayedImages.length <= 3) {
      return "h-64 sm:h-auto cursor-pointer";
    }
    

    switch(index) {
      case 0:
        return "sm:col-span-3 sm:row-span-3 h-64 sm:h-auto cursor-pointer";
      case 1:
        return "sm:col-span-2 sm:row-span-3 sm:col-start-4 h-64 sm:h-auto cursor-pointer";
      case 2:
        return "sm:col-span-2 sm:row-span-3 sm:row-start-4 h-64 sm:h-auto cursor-pointer";
      case 3:
        return "sm:col-span-3 sm:row-span-3 sm:col-start-3 sm:row-start-4 h-64 sm:h-auto cursor-pointer";
      default:
        return "h-64 sm:h-auto cursor-pointer";
    }
  };

  const renderMoreImagesIndicator = (index) => {
    if (hasMoreImages && index === displayedImages.length - 1) {
      return (
        <div 
          className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center cursor-pointer rounded-md"
          onClick={() => handleImageClick(index)}
        >
          <div className="text-white text-xl font-bold">
            +{images.length - displayedImages.length} more
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <Title fontSize="text-2xl" text="Gallery" />
      <div className="bg-white w-full lg:w-2/3 rounded-lg py-4">

        <div className={getGridLayout()}>
          {displayedImages.map((image, index) => (
            <div 
              key={index}
              className={`${getImageClassName(index)} relative`}
              onClick={() => handleImageClick(index)}
            >
              <img
                src={image}
                alt={`Event ${index + 1}`}
                className="w-full h-full object-cover rounded-lg"
              />
              {renderMoreImagesIndicator(index)}
            </div>
          ))}
        </div>


        {isOpen && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center">
            <div className="relative w-full max-w-4xl mx-auto">
              <button
                onClick={handleClose}
                className="absolute -top-12 right-0 text-white z-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="relative h-56 overflow-hidden rounded-lg md:h-96">
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={currentImageIndex}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "tween", ease: "easeInOut", duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <img
                      src={images[currentImageIndex]}
                      alt={`Slide ${currentImageIndex + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>


              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {images.length}
              </div>

              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default GalleryImages;