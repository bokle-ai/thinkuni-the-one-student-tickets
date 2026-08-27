import React, { useState } from "react";
import Title from "../../shared/Title";
import StaysProductCard from "../../shared/StaysProductCard";
import {Link} from "react-router-dom"

const staysLayout = () => {
  const query = new URLSearchParams(window.location.search).get("query");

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
    }
  ]);
  
  return (
    <div className="container mx-auto md:px-4 py-6">
      <div className="mb-8 flex justify-between items-center">
        <Title fontSize="text-3xl text-center" text="Stays" />
        <Link
          to={`/search/stays?query=${query}`}
          className="bg-white text-[#FE7A00] px-4 py-2 rounded-md hover:bg-[#FE7A00] hover:text-white flex items-center gap-2"
        >
           View More
        </Link>
      </div>

      {
        data.length == 0 ? (
          <div className="w-full flex justify-center items-center">
            <h1 className="text-[#4f5d77] text-xl font-semibold">No results Found</h1>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 w-full">
            { data.slice(0, 6).map((item) => (
              <StaysProductCard key={item.id} data={item} />
            ))}
          </div>
        )
      }

      <div className="mt-8 border-t border-gray-700 w-full" />
    </div>
  );
};

export default staysLayout;
