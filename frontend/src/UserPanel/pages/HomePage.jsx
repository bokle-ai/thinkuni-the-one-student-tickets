import React, { useState, useEffect } from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import PreLoader from "../shared/PreLoader";
import HeroSection from "../sections/homePage/HeroSection";
import CategoryGrid from "../sections/homePage/categoryGtrid";
import FeaturedCarousal from "../sections/homePage/featuredCarousal";
import TrendingNow from "../sections/homePage/trendingNow";
import FlashDeals from "../sections/homePage/flashDeals";
import PopularCategories from "../sections/homePage/popularCategories";
import CallToAction from "../sections/homePage/callToAction";
import FashionCarousel from "../sections/homePage/fashionCarousel";
import FoodCarousel from "../sections/homePage/foodCarousel";
import EducationCarousel from "../sections/homePage/educationCarousel";
import EntertainmentCarousel from "../sections/homePage/entertainmentCarousel";
import CareersCarousel from "../sections/homePage/careersCarousel";
import StaysCarousel from "../sections/homePage/staysCarousel";
import { ShoppingBag, Utensils, BookOpen, Film, Briefcase, Home} from 'lucide-react';
import SponserBannerSection from "../sections/homePage/SponserBannerSection";



const HomePage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    setTimeout(() => {
      setLoading(false);
    }, 2000); // Adjust the delay as needed
  }, []);

  const categories = [
    { name: 'Fashion', icon: <ShoppingBag size={24} />, description: 'Trendy outfits & accessories', route: "/fashion" },
    { name: 'Food', icon: <Utensils size={24} />, description: 'Tasty bites & gourmet options', route: "/food" },
    { name: 'Education', icon: <BookOpen size={24} />, description: 'Courses, Counselling and Training', route: "/education" },
    { name: 'Entertainment', icon: <Film size={24} />, description: 'Events, concerts and more', route: "/entertainment" },
    { name: 'Careers', icon: <Briefcase size={24} />, description: 'Internships and job listings', route: "/careers" },
    { name: 'Stays', icon: <Home size={24} />, description: 'PGs, Tours, Resort and Turfs', route: "/stays" },
  ];

  const featuredItems = [
    { title: 'Summer Collection', category: 'Fashion', tag: 'New', price: '$39.99', discount: '20% OFF', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Gourmet Food Box', category: 'Food', tag: 'Trending', price: '$24.99', discount: '', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'UX Design Course', category: 'Education', tag: 'Popular', price: '$89.99', discount: '30% OFF', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Beachfront Villa', category: 'Stays', tag: 'Featured', price: '$120/night', discount: '', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Concert Tickets', category: 'Entertainment', tag: 'Limited', price: '$75.00', discount: '15% OFF', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Marketing Internship', category: 'Careers', tag: 'New', price: 'Paid', discount: '', image: "https://placehold.co/600x400?font=roboto" },
  ];

  const trendingItems = [
    { title: 'Wireless Earbuds', category: 'Electronics', rating: 4.8, sales: 523, price: '$59.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Fitness Tracker', category: 'Health', rating: 4.7, sales: 438, price: '$49.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Graphic Design Tool', category: 'Software', rating: 4.9, sales: 312, price: '$19.99/mo', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Bamboo Utensil Set', category: 'Home', rating: 4.6, sales: 289, price: '$22.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Language Courses', category: 'Education', rating: 4.8, sales: 256, price: '$74.99', image: "https://placehold.co/600x400?font=roboto" },
  ];

  const flashDeals = [
    { title: 'Smart Watch', category: 'Tech', timeLeft: '2h 45m', discount: '40% OFF', price: '$79.99', originalPrice: '$129.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Portable Blender', category: 'Kitchen', timeLeft: '5h 12m', discount: '30% OFF', price: '$34.99', originalPrice: '$49.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Coffee Masterclass', category: 'Education', timeLeft: '8h 30m', discount: '50% OFF', price: '$49.99', originalPrice: '$99.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Weekend Getaway', category: 'Stays', timeLeft: '12h 20m', discount: '25% OFF', price: '$199.99', originalPrice: '$259.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Fitness Tracker', category: 'Health', timeLeft: '3h 15m', discount: '35% OFF', price: '$45.99', originalPrice: '$69.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Wireless Earbuds', category: 'Audio', timeLeft: '6h 40m', discount: '45% OFF', price: '$89.99', originalPrice: '$159.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Robot Vacuum', category: 'Home', timeLeft: '9h 10m', discount: '20% OFF', price: '$159.99', originalPrice: '$199.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Digital Camera', category: 'Photography', timeLeft: '4h 50m', discount: '30% OFF', price: '$299.99', originalPrice: '$429.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Yoga Mat Bundle', category: 'Fitness', timeLeft: '7h 25m', discount: '25% OFF', price: '$39.99', originalPrice: '$52.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Stylish Backpack', category: 'Fashion', timeLeft: '10h 05m', discount: '15% OFF', price: '$42.99', originalPrice: '$49.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Gaming Mouse', category: 'Gaming', timeLeft: '5h 55m', discount: '40% OFF', price: '$29.99', originalPrice: '$49.99', image: "https://placehold.co/600x400?font=roboto" },
    { title: 'Cookware Set', category: 'Kitchen', timeLeft: '11h 30m', discount: '50% OFF', price: '$119.99', originalPrice: '$239.99', image: "https://placehold.co/600x400?font=roboto" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {loading && (
        <div className="fixed inset-0 flex items-center justify-center  z-50">
          <PreLoader />
        </div>
      )}
      <div
        className={`${
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
        }`}
      >
        <HeroSection />
      </div>
      <div
        className={`${
          loading ? "opacity-0" : "opacity-100 transition-opacity duration-500"
        }`}
      >
        <div className="bg-white text-gray-800 font-[inter] overflow-x-hidden">
          <CategoryGrid categories={categories} />
          <FashionCarousel />
          <FoodCarousel />
          <SponserBannerSection />
          <FeaturedCarousal featuredItems={featuredItems} />
          <TrendingNow trendingItems={trendingItems} />
          <FlashDeals flashDeals={flashDeals} />
          <EducationCarousel />
          <EntertainmentCarousel />
          <PopularCategories />
          <CareersCarousel />
          <StaysCarousel />
          <CallToAction />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HomePage;
