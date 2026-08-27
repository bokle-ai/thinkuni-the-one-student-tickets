import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import FoodProductCard from "../../shared/FoodProductCard";

const UserSearchFood = () => {
    const [showAll, setShowAll] = useState(false);
    const [data, setData] = useState([
      {
        id: 1,
        name: "Greenhouse Barbecue",
        cuisine: "North Indian • Chinese",
        price: "₹2000 for two",
        location: "Kilpauk, Chennai",
        distance: "5.4 km",
        rating: 4.1,
        offers: "Flat 10% off on walk-in",
        imageUrl: "https://placehold.co/600x400/png",
        bank: "Up to 10% off with bank offers",
      },
      {
        id: 2,
        name: "Enoki",
        cuisine: "Chinese • Sushi",
        price: "₹1200 for two",
        location: "Fortel, Egmore, Chennai",
        distance: "4.6 km",
        rating: 3.9,
        offers: "Flat 25% off on pre-booking",
        imageUrl: "https://placehold.co/600x400/png",
        bank: "Up to 10% off with bank offers",
      },
      {
        id: 3,
        name: "Message In A Bottle",
        cuisine: "Chinese • North Indian",
        price: "₹1600 for two",
        location: "Fortel, Egmore, Chennai",
        distance: "4.6 km",
        rating: 4.3,
        offers: "Flat 35% off on pre-booking",
        imageUrl: "https://placehold.co/600x400/png",
        bank: "Up to 10% off with bank offers",
      },
      {
        id: 4,
        name: "Bayroot Bistro",
        cuisine: "Mediterranean • Lebanese",
        price: "₹1800 for two",
        location: "Besant Nagar, Chennai",
        distance: "6.1 km",
        rating: 4.5,
        offers: "Flat 20% off on dine-in",
        imageUrl: "https://placehold.co/600x400/png",
        bank: "5% cashback on select cards",
      },
      {
        id: 5,
        name: "The Madras Curry House",
        cuisine: "South Indian • Chettinad",
        price: "₹1000 for two",
        location: "T. Nagar, Chennai",
        distance: "3.9 km",
        rating: 4.0,
        offers: "Free dessert with main course",
        imageUrl: "https://placehold.co/600x400/png",
        bank: "Extra 10% off with credit card",
      },
      {
        id: 6,
        name: "Spice Symphony",
        cuisine: "Pan Asian • Thai",
        price: "₹1500 for two",
        location: "Velachery, Chennai",
        distance: "8.2 km",
        rating: 4.2,
        offers: "Flat 15% off on lunch buffet",
        imageUrl: "https://placehold.co/600x400/png",
        bank: "Dining rewards on selected banks",
      },
      {
        id: 7,
        name: "Cafe Noir",
        cuisine: "Continental • French",
        price: "₹1700 for two",
        location: "Adyar, Chennai",
        distance: "6.7 km",
        rating: 4.6,
        offers: "Buy 1 Get 1 on select items",
        imageUrl: "https://placehold.co/600x400/png",
        bank: "10% instant discount on all banks",
      },
      {
        id: 8,
        name: "Thirsty Owl Brewery",
        cuisine: "Craft Beer • Grill",
        price: "₹2200 for two",
        location: "Nungambakkam, Chennai",
        distance: "5.1 km",
        rating: 4.4,
        offers: "Free starter with beer bucket",
        imageUrl: "https://placehold.co/600x400/png",
        bank: "Up to 15% cashback on weekends",
      },
    ]);
  
  
    return (
        <>
        <Header/>
        <div className="container mx-auto md:px-4 py-6 custom-container">
        <div className="mb-8 flex justify-center items-center">
          <Title fontSize="text-3xl text-center" text="Results for your search..." />
        </div>
        { 
            data.length == 0 ? (
            <div className="mb-8 flex justify-center items-center">
              <Title fontSize="text-3xl text-center" text="No result found" />
            </div> ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 w-full">
            {data.map((item, index) => (
              <FoodProductCard key={index} data={item} />
            ))}
            </div>
            )
          }
        <div className="mt-8 border-t border-gray-700 w-full" />
      </div>
      <Footer/>
        </>
        
      
  );

};

export default UserSearchFood;
