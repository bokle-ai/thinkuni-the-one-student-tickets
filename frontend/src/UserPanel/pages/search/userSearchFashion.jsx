import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import FashionProductCard from "../../shared/FashionProductCard";

const UserSearchFashion = () => {
    const [showAll, setShowAll] = useState(false);
    const [data, setData] = useState([
        {
            id: 1,
            name: "T-Shirt",
            imageUrl: "https://placehold.co/192x96/png",
            price: 49.99,
            rating: 4.9,
            edition: "Basketball Edition",
            sizes: [7, 8, 9, 10, 11],
            highlightedSize: 10,
            colors: ["red", "green", "yellow"],
          },
          {
            id: 2,
            name: "Hoodie",
            imageUrl: "https://placehold.co/192x96/png",
            price: 59.99,
            rating: 4.7,
            edition: "Winter Edition",
            sizes: [5, 6, 7, 8],
            highlightedSize: 7,
            colors: ["black", "blue"],
          },
          {
            id: 3,
            name: "Pant",
            imageUrl: "https://placehold.co/192x96/png",
            price: 39.99,
            rating: 4.5,
            sizes: [30, 32, 34, 36],
            highlightedSize: 32,
            colors: ["blue", "gray"],
          },
          {
            id: 4,
            name: "Shirt",
            imageUrl: "https://placehold.co/192x96/png",
            price: 45.99,
            rating: 4.8,
            edition: "Casual Wear",
            sizes: [38, 40, 42],
            highlightedSize: 40,
            colors: ["white", "black"],
          },
          {
            id: 5,
            name: "Sweatshirt",
            imageUrl: "https://placehold.co/192x96/png",
            price: 55.0,
            rating: 4.6,
            edition: "Autumn Collection",
            sizes: [6, 7, 8],
            highlightedSize: 7,
            colors: ["maroon", "gray"],
          },
          {
            id: 6,
            name: "Joggers",
            imageUrl: "https://placehold.co/192x96/png",
            price: 35.5,
            rating: 4.4,
            sizes: [28, 30, 32],
            highlightedSize: 30,
            colors: ["navy", "olive"],
          },
          {
            id: 7,
            name: "Denim Jacket",
            imageUrl: "https://placehold.co/192x96/png",
            price: 69.99,
            rating: 4.9,
            edition: "Denim Classic",
            sizes: [38, 40, 42, 44],
            highlightedSize: 42,
            colors: ["blue", "black"],
          },
          {
            id: 8,
            name: "Formal Shirt",
            imageUrl: "https://placehold.co/192x96/png",
            price: 42.99,
            rating: 4.3,
            sizes: [38, 39, 40, 41],
            highlightedSize: 39,
            colors: ["white", "light blue"],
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
              <FashionProductCard key={index} data={item} />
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

export default UserSearchFashion;
