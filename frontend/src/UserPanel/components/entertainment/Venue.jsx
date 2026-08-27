import React from "react";

import { MapPin } from "lucide-react";
import Title from "../../shared/Title";

const Venue = ({data}) => {
  const handleGetDirections = () => {
    window.open(
      `https://www.google.com/maps?q=${data.eventLocation.latitude},${data.eventLocation.longitude}`
    );
  };

  return (
    <div className="w-full lg:w-2/3  py-4">
      <div className="w-full  max-w-[800px] ">
        <Title fontSize="text-2xl mb-4" text="Venue" />

        <div className="w-full bg-white rounded-lg  border border-gray-300">
          <div className="p-6">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-heading">
                  {data.eventLocation.place}
                </h2>
                <p className="text-gray-600 max-w-xl">
                  {data.eventLocation.address}
                </p>
              </div>

              <button
                onClick={handleGetDirections}
                className="flex items-center text-sm font-semibold px-3 py-2 bg-white text-[#242E44] rounded-md  border hover:border-brand hover:text-brand transition-colors"
              >
                <MapPin className="w-4 h-4 mr-1" />
                <span>Get Directions</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Venue;
