import React from "react";
import error from "../../assets/error/error.jpg";
import { Link } from "react-router-dom";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
const Error = () => {
  return (
    <div>
      <Header />
      <div className="flex py-10 items-center justify-center bg-white">
        <div className="text-center">
          <img
            src={error}
            className="w-53 h-auto max-w-xs mx-auto object-contain"
            alt="Error"
          />
          <h2 className="text-3xl font-[anton] font-thin text-gray-800 mt-4">
            Page Not Found
          </h2>
          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-[#FE7A00] px-6 py-3 text-white text-lg font-semibold hover:bg-orange-600 transition"
          >
            Go Back Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Error;
