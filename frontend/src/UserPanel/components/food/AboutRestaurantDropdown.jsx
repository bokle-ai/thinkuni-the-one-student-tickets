import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const RestaurantDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="w-full max-w-[43rem]  py-4">
      <div
        className="p-4 flex justify-between rounded-md border items-center"
        onClick={toggleDropdown}
      >
        <h2 className="font-[anton] text-sm">About</h2>
        <ChevronDown
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          size={24}
        />
      </div>

      {isOpen && (
        <div className="bg-white p-4 border border-gray-300">
          <p className="mb-2">
            Welcome to our restaurant, where culinary excellence meets warm
            hospitality. Established in 2010, we've been serving the community
            with passion and dedication.
          </p>
          <p className="mb-2">
            Our menu features locally-sourced ingredients prepared with
            traditional techniques and innovative twists. Each dish tells a
            story of heritage and creativity.
          </p>
          <p>
            The ambiance reflects our commitment to sustainability and comfort,
            creating the perfect setting for memorable dining experiences with
            friends and family.
          </p>
        </div>
      )}
    </div>
  );
};

export default RestaurantDropdown;
