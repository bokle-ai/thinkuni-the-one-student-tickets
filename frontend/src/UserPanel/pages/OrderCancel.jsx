import React from "react";
import Header from "../shared/Header";
import Footer from "../shared/Footer";
import cancel from "../../assets/error/orderno.jpg";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const OrderCancel = () => {
  return (
    <div>
      <Header />
      <div className="flex  items-center justify-center bg-white">
        <div className="text-center py-10">
          <img
            src={cancel}
            className="w-53 h-auto max-w-xs mx-auto object-contain"
            alt="Error"
          />
          <h2 className="text-2xl font-[anton]  text-gray-800 mt-4">
            <span className="">Your Order has not been Placed ,</span>
            <span className=""> Please Try Again</span>
          </h2>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#FE7A00] px-6 py-3 text-white text-lg font-semibold hover:bg-orange-600 transition"
          >
            {/* <Home size={20} /> */}
            Home Page
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderCancel;
