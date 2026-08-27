import React from "react";
import { Link } from "react-router-dom";
import cook from "../../assets/cook.jpg";

const Cooking = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center bg-white px-4 sm:px-6 lg:px-8">
        <div className="text-center py-10 max-w-lg w-full">
          <img
            src={cook}
            className="w-full h-auto max-w-xs mx-auto object-contain"
            alt="Cooking"
          />
          <h2 className="text-2xl sm:text-3xl font-[anton] font-thin text-gray-800 mt-4">
            Content serving soon!
          </h2>
          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-[#FE7A00] px-6 py-3 text-white text-base sm:text-lg font-semibold hover:bg-orange-600 transition"
          >
            Go Back Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cooking;
