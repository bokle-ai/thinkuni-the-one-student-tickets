import Header from "../../shared/Header";
import Footer from "../../shared/Footer";
import React, { useState, useEffect } from "react";
import Title from "../../shared/Title";
import StaysProductCard from "../../shared/StaysProductCard";
const userSearchStays = () => {
    const [data, setData] = useState([
        {
            id: 101,
            name: "KC Hostels",
            imageUrl: "https://placehold.co/192x96/png",
            category: "Hostels/PG's"
          },
          {
            id: 102,
            name: "Hilton PG's",
            imageUrl: "https://placehold.co/192x96/png",
            category: "Hostels/PG's"
          },
          {
            id: 103,
            name: "Zen Turf",
            imageUrl: "https://placehold.co/192x96/png",
            category: "Turfs"
          },
          {
            id: 104,
            name: "Hilton Resorts",
            imageUrl: "https://placehold.co/192x96/png",
            category: "Resorts"
          },
          {
            id: 105,
            name: "Goa Trip",
            imageUrl: "https://placehold.co/192x96/png",
            category: "Tours"
          },
          {
            id: 106,
            name: "Delhi Trip",
            imageUrl: "https://placehold.co/192x96/png",
            category: "Tours"
          },
          {
            id: 107,
            name: "Galaxy Turf",
            imageUrl: "https://placehold.co/192x96/png",
            category: "Turfs"
          },
          {
            id: 108,
            name: "Beachside Resort",
            imageUrl: "https://placehold.co/192x96/png",
            category: "Resorts"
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
              <StaysProductCard key={index} data={item} />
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

export default userSearchStays;
