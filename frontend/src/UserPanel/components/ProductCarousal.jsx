import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "../styles/ProductCarousal.css"; // Custom styles
import ProductCard from "./ProductCard"; // Your existing card component

const ProductCarousel = ({ products }) => {
  return (
    <div className="custom-swiper-container">
      <Swiper
        modules={[Navigation]}
        spaceBetween={15} // Same as PrimeReact's default spacing
        slidesPerView={4} // Default visible slides
        loop={true} // Circular scrolling
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        breakpoints={{
          1400: { slidesPerView: 4 },
          1200: { slidesPerView: 3 },
          1024: { slidesPerView: 3 },
          768: { slidesPerView: 2 },
          480: { slidesPerView: 1 },
          320: { slidesPerView: 1 },
        }}
        className="mySwiper"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
      {/* Custom Navigation Arrows */}
      <div className="swiper-button-prev custom-nav"></div>
      <div className="swiper-button-next custom-nav"></div>
    </div>
  );
};

export default ProductCarousel;
