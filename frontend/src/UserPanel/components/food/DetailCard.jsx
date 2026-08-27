import React from "react";
import { CiLocationOn, CiBookmark } from "react-icons/ci";
import { FaStar } from "react-icons/fa";

const DetailCard = () => {
  const restaurantDetails = [
    {
      id: 1,
      name: "The Gourmet Kitchen",
      tag: "Fine Dining",
      location: "123 Main Street, New York",
      rating: "4.5",
    },
  ];

  return (
    <div className="w-full xl:min-w-[200px] mx-auto xl:mx-0 xl:bg-white xl:border border-[#E1E3E6] rounded-lg px-4 py-6">
      {restaurantDetails.map((restaurant) => (
        <article key={restaurant.id} className="space-y-4">
          <div className="space-y-4">
            <h1 className="text-2xl font-[anton] text-gray-900">
              {restaurant.name}
            </h1>
            <div className="text-lg space-y-3">
              <p className="text-gray-600 flex items-center gap-1">
                <CiBookmark aria-hidden="true" />
                {restaurant.tag}
              </p>
              <p className="text-gray-600 flex items-center gap-1">
                <CiLocationOn aria-hidden="true" />
                {restaurant.location}
              </p>
              <p className="text-gray-600 flex items-center gap-1">
                <FaStar className="text-yellow-500" aria-hidden="true" />
                {restaurant.rating} / 5
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default DetailCard;
